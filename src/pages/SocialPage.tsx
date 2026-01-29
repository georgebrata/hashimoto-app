import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { 
  MessageCircle, 
  Heart, 
  Users, 
  Send, 
  Hash,
  Shield,
  Plus,
  Eye,
  EyeOff
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { ChatRoom, ChatMessage } from '../types';
import { format } from 'date-fns';

export const SocialPage: React.FC = () => {
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const availableTags = [
    'fatigue', 'brain-fog', 'weight-gain', 'anxiety', 'depression',
    'medication', 'diet', 'exercise', 'sleep', 'stress',
    'doctor-visit', 'lab-results', 'symptoms', 'support'
  ];

  useEffect(() => {
    const loadData = async () => {
      await dataService.initialize();
      setChatRooms(dataService.getChatRooms());
    };
    loadData();
  }, []);

  useEffect(() => {
    if (selectedRoom) {
      setMessages(dataService.getChatMessages(selectedRoom.id));
    }
  }, [selectedRoom]);

  const handleRoomSelect = (room: ChatRoom) => {
    setSelectedRoom(room);
    setMessages(dataService.getChatMessages(room.id));
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedRoom) return;

    const success = dataService.addChatMessage({
      roomId: selectedRoom.id,
      userId: 'current_user',
      username: isAnonymous ? 'Anonymous' : 'You',
      message: newMessage.trim(),
      tags: selectedTags,
      isAnonymous
    });

    if (success) {
      setMessages(dataService.getChatMessages(selectedRoom.id));
      setNewMessage('');
      setSelectedTags([]);
      setShowNewMessage(false);
    }
  };

  const handleReaction = (messageId: string, reactionType: 'understand' | 'beenThere') => {
    const success = dataService.addReaction(messageId, reactionType);
    if (success && selectedRoom) {
      setMessages(dataService.getChatMessages(selectedRoom.id));
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const getRoomIcon = (category: ChatRoom['category']) => {
    switch (category) {
      case 'general': return <Users className="h-5 w-5" />;
      case 'symptoms': return <Heart className="h-5 w-5" />;
      case 'lifestyle': return <MessageCircle className="h-5 w-5" />;
      case 'appointments': return <Shield className="h-5 w-5" />;
      default: return <MessageCircle className="h-5 w-5" />;
    }
  };

  const getCategoryColor = (category: ChatRoom['category']) => {
    switch (category) {
      case 'general': return 'text-blue-600 bg-blue-50';
      case 'symptoms': return 'text-red-600 bg-red-50';
      case 'lifestyle': return 'text-green-600 bg-green-50';
      case 'appointments': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Community Support
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Connect with others on similar journeys. Share experiences, find support, 
          and discover you're not alone in managing Hashimoto's.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat Rooms List */}
        <div className="lg:col-span-1">
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Discussion Rooms
            </h2>
            <div className="space-y-3">
              {chatRooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => handleRoomSelect(room)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    selectedRoom?.id === room.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <div className={`p-2 rounded-lg mr-3 ${getCategoryColor(room.category)}`}>
                        {getRoomIcon(room.category)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {room.name}
                        </h3>
                        <p className="text-gray-600 text-xs mt-1">
                          {room.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                    <span>{room.messageCount} messages</span>
                    <span className="px-2 py-1 bg-gray-100 rounded-full">
                      {room.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Community Guidelines */}
          <Card className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Shield className="h-5 w-5 text-green-500 mr-2" />
              Community Guidelines
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Be respectful and supportive</li>
              <li>• Share experiences, not medical advice</li>
              <li>• Respect privacy and anonymity</li>
              <li>• Report inappropriate content</li>
              <li>• Remember: we're all in this together</li>
            </ul>
          </Card>
        </div>

        {/* Chat Messages */}
        <div className="lg:col-span-2">
          {selectedRoom ? (
            <Card className="h-[600px] flex flex-col">
              {/* Room Header */}
              <div className="border-b border-gray-200 pb-4 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg mr-3 ${getCategoryColor(selectedRoom.category)}`}>
                      {getRoomIcon(selectedRoom.category)}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {selectedRoom.name}
                      </h2>
                      <p className="text-gray-600 text-sm">
                        {selectedRoom.description}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowNewMessage(true)}
                    leftIcon={<Plus className="h-4 w-4" />}
                  >
                    New Message
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.length > 0 ? (
                  messages.map((message) => (
                    <div key={message.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center">
                          <span className="font-semibold text-gray-900 text-sm">
                            {message.username}
                          </span>
                          {message.isAnonymous && (
                            <span className="ml-2 px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
                              Anonymous
                            </span>
                          )}
                        </div>
                        <span className="text-gray-500 text-xs">
                          {format(new Date(message.timestamp), 'MMM dd, HH:mm')}
                        </span>
                      </div>
                      
                      <p className="text-gray-700 mb-3">
                        {message.message}
                      </p>
                      
                      {message.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {message.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full flex items-center"
                            >
                              <Hash className="h-3 w-3 mr-1" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => handleReaction(message.id, 'understand')}
                          className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          <Heart className="h-4 w-4 mr-1" />
                          I understand ({message.reactions.understand})
                        </button>
                        <button
                          onClick={() => handleReaction(message.id, 'beenThere')}
                          className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors"
                        >
                          <Users className="h-4 w-4 mr-1" />
                          I've been there ({message.reactions.beenThere})
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No messages yet in this room</p>
                    <Button onClick={() => setShowNewMessage(true)}>
                      Start the conversation
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            <Card className="h-[600px] flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Select a Discussion Room
                </h3>
                <p className="text-gray-600">
                  Choose a room from the left to start reading and participating in conversations.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* New Message Modal */}
      <Modal
        isOpen={showNewMessage}
        onClose={() => setShowNewMessage(false)}
        title={`New Message in ${selectedRoom?.name}`}
        size="lg"
      >
        <div className="space-y-6">
          {/* Anonymous Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              {isAnonymous ? (
                <EyeOff className="h-5 w-5 text-gray-500 mr-3" />
              ) : (
                <Eye className="h-5 w-5 text-gray-500 mr-3" />
              )}
              <div>
                <h4 className="font-medium text-gray-900">Anonymous Posting</h4>
                <p className="text-sm text-gray-600">
                  Your username will be hidden from other users
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnonymous ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnonymous ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Message Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Message
            </label>
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Share your thoughts, experiences, or questions..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags (optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-blue-100 border-blue-300 text-blue-800'
                      : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
            {selectedTags.length > 0 && (
              <p className="text-sm text-gray-600 mt-2">
                Selected: {selectedTags.join(', ')}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <Button 
              variant="outline" 
              onClick={() => setShowNewMessage(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              leftIcon={<Send className="h-4 w-4" />}
            >
              Post Message
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};