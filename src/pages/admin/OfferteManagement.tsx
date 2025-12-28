import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import { Search, Mail, Phone, Building2, Calendar, MessageSquare, Send } from 'lucide-react';

interface Offerte {
  id: string;
  bedrijfsnaam: string;
  contactpersoon: string;
  email: string;
  telefoonnummer: string;
  status: string;
  form_data: any;
  created_at: string;
}

export default function OfferteManagement() {
  const [offertes, setOffertes] = useState<Offerte[]>([]);
  const [selectedOfferte, setSelectedOfferte] = useState<Offerte | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [messageSubject, setMessageSubject] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);

  useEffect(() => {
    loadOffertes();
  }, []);

  async function loadOffertes() {
    try {
      const { data, error } = await supabase
        .from('offerte_aanvragen')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOffertes(data || []);
    } catch (error) {
      console.error('Error loading offertes:', error);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, newStatus: string) {
    try {
      const { error } = await supabase
        .from('offerte_aanvragen')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      await supabase
        .from('offerte_communications')
        .insert({
          offerte_id: id,
          message_type: 'status_change',
          subject: `Status changed to ${newStatus}`,
          content: `Status was changed from ${offertes.find(o => o.id === id)?.status} to ${newStatus}`,
        });

      await loadOffertes();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  }

  async function sendMessage() {
    if (!selectedOfferte || !messageSubject || !messageContent) {
      alert('Please fill in all fields');
      return;
    }

    setSendingMessage(true);

    try {
      const { error: commError } = await supabase
        .from('offerte_communications')
        .insert({
          offerte_id: selectedOfferte.id,
          message_type: 'email_sent',
          subject: messageSubject,
          content: messageContent,
        });

      if (commError) throw commError;

      alert('Message logged successfully! (Email sending would be integrated here)');
      setMessageSubject('');
      setMessageContent('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setSendingMessage(false);
    }
  }

  const filteredOffertes = offertes.filter((offerte) => {
    const matchesSearch =
      offerte.bedrijfsnaam.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offerte.contactpersoon.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offerte.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || offerte.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Offerte Aanvragen</h1>
          <p className="text-slate-600 mt-2">Manage and respond to quote requests</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by company, contact, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="animate-pulse space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-slate-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        ) : filteredOffertes.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No offertes found</h3>
            <p className="text-slate-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {filteredOffertes.map((offerte) => (
                <div
                  key={offerte.id}
                  onClick={() => setSelectedOfferte(offerte)}
                  className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer ${
                    selectedOfferte?.id === offerte.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{offerte.bedrijfsnaam}</h3>
                      <p className="text-slate-600">{offerte.contactpersoon}</p>
                    </div>
                    <select
                      value={offerte.status}
                      onChange={(e) => {
                        e.stopPropagation();
                        updateStatus(offerte.id, e.target.value);
                      }}
                      className="px-3 py-1 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Mail className="w-4 h-4" />
                      {offerte.email}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-4 h-4" />
                      {offerte.telefoonnummer}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(offerte.created_at).toLocaleDateString('nl-NL')}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              {selectedOfferte ? (
                <div className="bg-white rounded-xl p-6 shadow-sm sticky top-6">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">Send Message</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">To</label>
                      <input
                        type="text"
                        value={selectedOfferte.email}
                        disabled
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                      <input
                        type="text"
                        value={messageSubject}
                        onChange={(e) => setMessageSubject(e.target.value)}
                        placeholder="Re: Your Quote Request"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                      <textarea
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        rows={8}
                        placeholder="Type your message here..."
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      />
                    </div>

                    <button
                      onClick={sendMessage}
                      disabled={sendingMessage}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      {sendingMessage ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl p-12 text-center shadow-sm">
                  <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">Select an offerte to send a message</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
