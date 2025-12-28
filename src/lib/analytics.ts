import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface PageViewData {
  page_path: string;
  page_title: string;
  time_on_page_seconds?: number;
  scroll_depth_percent?: number;
}

interface EventData {
  event_type: string;
  event_name: string;
  event_data?: Record<string, any>;
}

class Analytics {
  private visitorId: string;
  private sessionId: string;
  private currentPagePath: string;
  private pageViewStartTime: number;
  private maxScrollDepth: number = 0;
  private sessionStartTime: number;
  private pageViewId: string | null = null;

  constructor() {
    this.visitorId = this.getOrCreateVisitorId();
    this.sessionId = this.getOrCreateSessionId();
    this.currentPagePath = window.location.pathname;
    this.pageViewStartTime = Date.now();
    this.sessionStartTime = Date.now();

    this.initializeVisitor();
    this.initializeSession();
    this.setupEventListeners();
  }

  private getOrCreateVisitorId(): string {
    let visitorId = localStorage.getItem('analytics_visitor_id');
    if (!visitorId) {
      visitorId = crypto.randomUUID();
      localStorage.setItem('analytics_visitor_id', visitorId);
    }
    return visitorId;
  }

  private getOrCreateSessionId(): string {
    const sessionKey = 'analytics_session_id';
    const sessionTimeKey = 'analytics_session_time';
    const sessionTimeout = 30 * 60 * 1000;

    let sessionId = sessionStorage.getItem(sessionKey);
    const sessionTime = sessionStorage.getItem(sessionTimeKey);

    if (!sessionId || !sessionTime || Date.now() - parseInt(sessionTime) > sessionTimeout) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem(sessionKey, sessionId);
    }

    sessionStorage.setItem(sessionTimeKey, Date.now().toString());
    return sessionId;
  }

  private async initializeVisitor() {
    try {
      const { data: existingVisitor } = await supabase
        .from('visitors')
        .select('id, total_sessions, total_pageviews')
        .eq('id', this.visitorId)
        .maybeSingle();

      if (!existingVisitor) {
        await supabase.from('visitors').insert({
          id: this.visitorId,
          metadata: this.getDeviceInfo(),
        });
      } else {
        await supabase
          .from('visitors')
          .update({
            last_seen: new Date().toISOString(),
            total_sessions: existingVisitor.total_sessions + 1,
          })
          .eq('id', this.visitorId);
      }
    } catch (error) {
      console.error('Analytics: Failed to initialize visitor', error);
    }
  }

  private async initializeSession() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const deviceInfo = this.getDeviceInfo();

      await supabase.from('sessions').insert({
        id: this.sessionId,
        visitor_id: this.visitorId,
        referrer: document.referrer || null,
        utm_source: urlParams.get('utm_source'),
        utm_medium: urlParams.get('utm_medium'),
        utm_campaign: urlParams.get('utm_campaign'),
        device_type: deviceInfo.device_type,
        browser: deviceInfo.browser,
        os: deviceInfo.os,
      });
    } catch (error) {
      console.error('Analytics: Failed to initialize session', error);
    }
  }

  private getDeviceInfo() {
    const ua = navigator.userAgent;
    let device_type = 'desktop';

    if (/mobile/i.test(ua)) device_type = 'mobile';
    else if (/tablet|ipad/i.test(ua)) device_type = 'tablet';

    let browser = 'unknown';
    if (ua.includes('Firefox')) browser = 'Firefox';
    else if (ua.includes('Chrome')) browser = 'Chrome';
    else if (ua.includes('Safari')) browser = 'Safari';
    else if (ua.includes('Edge')) browser = 'Edge';

    let os = 'unknown';
    if (ua.includes('Windows')) os = 'Windows';
    else if (ua.includes('Mac')) os = 'macOS';
    else if (ua.includes('Linux')) os = 'Linux';
    else if (ua.includes('Android')) os = 'Android';
    else if (ua.includes('iOS')) os = 'iOS';

    return { device_type, browser, os };
  }

  private setupEventListeners() {
    let scrollTimeout: NodeJS.Timeout;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const scrollDepth = this.calculateScrollDepth();
        if (scrollDepth > this.maxScrollDepth) {
          this.maxScrollDepth = scrollDepth;
        }
      }, 150);
    });

    window.addEventListener('beforeunload', () => {
      this.endPageView();
      this.endSession();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.endPageView();
      }
    });
  }

  private calculateScrollDepth(): number {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
    return Math.min(Math.round(scrollPercent), 100);
  }

  async trackPageView(path?: string, title?: string) {
    if (this.pageViewId) {
      await this.endPageView();
    }

    this.currentPagePath = path || window.location.pathname;
    this.pageViewStartTime = Date.now();
    this.maxScrollDepth = 0;

    try {
      const { data } = await supabase
        .from('page_views')
        .insert({
          session_id: this.sessionId,
          visitor_id: this.visitorId,
          page_path: this.currentPagePath,
          page_title: title || document.title,
        })
        .select('id')
        .single();

      if (data) {
        this.pageViewId = data.id;
      }

      await supabase
        .from('visitors')
        .update({ total_pageviews: supabase.rpc('increment', { x: 1 }) })
        .eq('id', this.visitorId);

      await supabase
        .from('sessions')
        .update({ pageviews_count: supabase.rpc('increment', { x: 1 }) })
        .eq('id', this.sessionId);
    } catch (error) {
      console.error('Analytics: Failed to track page view', error);
    }
  }

  private async endPageView() {
    if (!this.pageViewId) return;

    const timeOnPage = Math.round((Date.now() - this.pageViewStartTime) / 1000);

    try {
      await supabase
        .from('page_views')
        .update({
          time_on_page_seconds: timeOnPage,
          scroll_depth_percent: this.maxScrollDepth,
        })
        .eq('id', this.pageViewId);

      this.pageViewId = null;
    } catch (error) {
      console.error('Analytics: Failed to end page view', error);
    }
  }

  async trackEvent(eventData: EventData) {
    try {
      await supabase.from('events').insert({
        session_id: this.sessionId,
        visitor_id: this.visitorId,
        event_type: eventData.event_type,
        event_name: eventData.event_name,
        page_path: this.currentPagePath,
        event_data: eventData.event_data || {},
      });
    } catch (error) {
      console.error('Analytics: Failed to track event', error);
    }
  }

  async trackClick(elementName: string, elementData?: Record<string, any>) {
    await this.trackEvent({
      event_type: 'click',
      event_name: elementName,
      event_data: elementData,
    });
  }

  async trackFormStart(formName: string) {
    await this.trackEvent({
      event_type: 'form_start',
      event_name: formName,
    });
  }

  async trackFormField(formName: string, fieldName: string) {
    await this.trackEvent({
      event_type: 'form_field',
      event_name: `${formName}_${fieldName}`,
      event_data: { form: formName, field: fieldName },
    });
  }

  async trackFormAbandonment(formName: string, fieldsFilled: Record<string, boolean>) {
    try {
      await supabase.from('form_abandonments').insert({
        session_id: this.sessionId,
        visitor_id: this.visitorId,
        form_name: formName,
        page_path: this.currentPagePath,
        fields_filled: fieldsFilled,
      });
    } catch (error) {
      console.error('Analytics: Failed to track form abandonment', error);
    }
  }

  async trackFormSubmission(formName: string, formData?: Record<string, any>) {
    await this.trackEvent({
      event_type: 'form_submit',
      event_name: formName,
      event_data: formData,
    });
  }

  async trackLead(leadData: {
    email: string;
    company_name?: string;
    phone?: string;
    lead_source: string;
    conversion_page: string;
    metadata?: Record<string, any>;
  }) {
    try {
      const { data: visitor } = await supabase
        .from('visitors')
        .select('total_sessions, total_pageviews')
        .eq('id', this.visitorId)
        .single();

      const { data: firstPageView } = await supabase
        .from('page_views')
        .select('page_path')
        .eq('visitor_id', this.visitorId)
        .order('viewed_at', { ascending: true })
        .limit(1)
        .maybeSingle();

      await supabase.from('leads').insert({
        visitor_id: this.visitorId,
        email: leadData.email,
        company_name: leadData.company_name,
        phone: leadData.phone,
        lead_source: leadData.lead_source,
        first_touch_page: firstPageView?.page_path || '/',
        conversion_page: leadData.conversion_page,
        total_sessions_before_conversion: visitor?.total_sessions || 1,
        total_pageviews_before_conversion: visitor?.total_pageviews || 1,
        metadata: leadData.metadata || {},
      });

      await supabase
        .from('visitors')
        .update({ is_lead: true })
        .eq('id', this.visitorId);
    } catch (error) {
      console.error('Analytics: Failed to track lead', error);
    }
  }

  private async endSession() {
    const sessionDuration = Math.round((Date.now() - this.sessionStartTime) / 1000);

    try {
      await supabase
        .from('sessions')
        .update({
          ended_at: new Date().toISOString(),
          duration_seconds: sessionDuration,
        })
        .eq('id', this.sessionId);
    } catch (error) {
      console.error('Analytics: Failed to end session', error);
    }
  }

  getVisitorId(): string {
    return this.visitorId;
  }

  getSessionId(): string {
    return this.sessionId;
  }
}

export const analytics = new Analytics();
