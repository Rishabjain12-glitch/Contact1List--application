import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Plus,
  X,
  Mail,
  Phone,
  MapPin,
  User,
  Edit2,
  Trash2,
} from 'lucide-react';

// Initial contacts data - simulating API response
const INITIAL_CONTACTS = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    avatar: 'SM',
    color: '#8B5CF6',
  },
  {
    id: 2,
    name: 'James Rodriguez',
    email: 'j.rodriguez@email.com',
    phone: '+1 (555) 234-5678',
    location: 'Austin, TX',
    avatar: 'JR',
    color: '#EC4899',
  },
  {
    id: 3,
    name: 'Emily Chen',
    email: 'emily.chen@email.com',
    phone: '+1 (555) 345-6789',
    location: 'Seattle, WA',
    avatar: 'EC',
    color: '#10B981',
  },
  {
    id: 4,
    name: "Michael O'Brien",
    email: 'mobrien@email.com',
    phone: '+1 (555) 456-7890',
    location: 'Boston, MA',
    avatar: 'MO',
    color: '#F59E0B',
  },
  {
    id: 5,
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+1 (555) 567-8901',
    location: 'New York, NY',
    avatar: 'PS',
    color: '#3B82F6',
  },
  {
    id: 6,
    name: 'David Kim',
    email: 'david.kim@email.com',
    phone: '+1 (555) 678-9012',
    location: 'Los Angeles, CA',
    avatar: 'DK',
    color: '#EF4444',
  },
  {
    id: 7,
    name: 'Lisa Anderson',
    email: 'l.anderson@email.com',
    phone: '+1 (555) 789-0123',
    location: 'Chicago, IL',
    avatar: 'LA',
    color: '#14B8A6',
  },
  {
    id: 8,
    name: 'Robert Taylor',
    email: 'rtaylor@email.com',
    phone: '+1 (555) 890-1234',
    location: 'Denver, CO',
    avatar: 'RT',
    color: '#A855F7',
  },
];

const AVATAR_COLORS = [
  '#8B5CF6',
  '#EC4899',
  '#10B981',
  '#F59E0B',
  '#3B82F6',
  '#EF4444',
  '#14B8A6',
  '#A855F7',
];

const ContactCard = ({ contact, onEdit, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <div
      className="bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-white font-semibold text-lg flex-shrink-0"
          style={{ backgroundColor: contact.color }}
        >
          {contact.avatar}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-900 text-lg truncate">
              {contact.name}
            </h3>
            <div
              className={`flex gap-1 transition-opacity duration-200 ${
                showActions ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <button
                onClick={() => onEdit(contact)}
                className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                title="Edit contact"
              >
                <Edit2 size={16} className="text-gray-600" />
              </button>
              <button
                onClick={() => onDelete(contact.id)}
                className="p-1.5 hover:bg-red-50 rounded transition-colors"
                title="Delete contact"
              >
                <Trash2 size={16} className="text-red-600" />
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <Mail size={14} className="flex-shrink-0" />
              <span className="truncate">{contact.email}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <Phone size={14} className="flex-shrink-0" />
              <span>{contact.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <MapPin size={14} className="flex-shrink-0" />
              <span>{contact.location}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AddContactModal = ({ isOpen, onClose, onAdd, editingContact }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingContact) {
      setFormData({
        name: editingContact.name,
        email: editingContact.email,
        phone: editingContact.phone,
        location: editingContact.location,
      });
    } else {
      setFormData({ name: '', email: '', phone: '', location: '' });
    }
    setErrors({});
  }, [editingContact, isOpen]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const nameParts = formData.name.trim().split(' ');
      const avatar =
        nameParts.length > 1
          ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
          : formData.name.substring(0, 2).toUpperCase();

      const contactData = {
        ...formData,
        avatar,
        color: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      };

      onAdd(contactData);
      setFormData({ name: '', email: '', phone: '', location: '' });
      setErrors({});
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {editingContact ? 'Edit Contact' : 'Add New Contact'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="john.doe@email.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="+1 (555) 123-4567"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.location ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="San Francisco, CA"
            />
            {errors.location && (
              <p className="text-red-500 text-xs mt-1">{errors.location}</p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              {editingContact ? 'Save Changes' : 'Add Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

function App() {
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) return contacts;

    const query = searchQuery.toLowerCase();
    return contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(query) ||
        contact.email.toLowerCase().includes(query) ||
        contact.location.toLowerCase().includes(query)
    );
  }, [contacts, searchQuery]);

  const handleAddContact = (contactData) => {
    if (editingContact) {
      setContacts(
        contacts.map((c) =>
          c.id === editingContact.id
            ? { ...contactData, id: c.id, avatar: c.avatar, color: c.color }
            : c
        )
      );
      setEditingContact(null);
    } else {
      const newContact = {
        ...contactData,
        id: Math.max(...contacts.map((c) => c.id), 0) + 1,
      };
      setContacts([newContact, ...contacts]);
    }
    setIsModalOpen(false);
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  const handleDeleteContact = (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Contacts</h1>
          <p className="text-gray-600">Manage and organize your contacts</p>
        </div>

        {/* Search and Add Section */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search contacts by name, email, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <button
            onClick={() => {
              setEditingContact(null);
              setIsModalOpen(true);
            }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <Plus size={20} />
            Add Contact
          </button>
        </div>

        {/* Stats Bar */}
        <div className="mb-6 bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User size={18} className="text-gray-500" />
              <span className="text-gray-600">
                {filteredContacts.length}{' '}
                {filteredContacts.length === 1 ? 'contact' : 'contacts'}
                {searchQuery && ` found for "${searchQuery}"`}
              </span>
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        </div>

        {/* Contact List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-5 shadow-sm animate-pulse"
              >
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/5"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center shadow-sm">
            <User size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {searchQuery ? 'No contacts found' : 'No contacts yet'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery
                ? `Try adjusting your search for "${searchQuery}"`
                : 'Get started by adding your first contact'}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
              >
                <Plus size={20} />
                Add Your First Contact
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {filteredContacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onEdit={handleEditContact}
                onDelete={handleDeleteContact}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Contact Modal */}
      <AddContactModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingContact(null);
        }}
        onAdd={handleAddContact}
        editingContact={editingContact}
      />
    </div>
  );
}

export default App;
