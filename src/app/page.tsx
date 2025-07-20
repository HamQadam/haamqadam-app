'use client';

import { useEffect, useState } from 'react';

// Define the type for the recipient selection
type RecipientType = 'telegram' | 'email';

// Define the structure of a user object for notifications
type NotificationUser = {
  chat_id: number;
  username: string;
  full_name: string;
};

// A reusable Alert component for feedback messages
const Alert = ({
                 type,
                 message,
               }: {
  type: 'success' | 'warning';
  message: string;
}) => {
  const baseClasses = 'p-4 rounded-md flex items-center gap-x-3';
  const typeClasses = {
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
  };

  const Icon = () => {
    if (type === 'success') {
      return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 flex-shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
      );
    }
    if (type === 'warning') {
      return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 flex-shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
          </svg>
      );
    }
    return null;
  };

  return (
      <div className={`${baseClasses} ${typeClasses[type]}`}>
        <Icon />
        <p className="text-sm font-medium">{message}</p>
      </div>
  );
};


export default function SendMessagePage() {
  // Component's state variables
  const [users, setUsers] = useState<NotificationUser[]>([]);
  const [recipientType, setRecipientType] = useState<RecipientType>('telegram');
  const [selectedChatId, setSelectedChatId] = useState<string>('');
  const [customEmail, setCustomEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Separate states for different types of feedback
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  // Fetch users on the initial render
  useEffect(() => {
    fetch('/api/v1/public/users')
        .then((res) => res.json())
        .then((data) => setUsers(data))
        .catch((err) => console.error('Failed to fetch users', err));
  }, []);

  // Clear feedback messages when the user starts typing again
  useEffect(() => {
    if (message || customEmail || selectedChatId) {
      setSuccessMessage(null);
      setWarningMessage(null);
    }
  }, [message, customEmail, selectedChatId]);


  const handleRecipientTypeChange = (type: RecipientType) => {
    setRecipientType(type);
    // Clear previous selections when changing recipient type
    setSelectedChatId('');
    setCustomEmail('');
    setSuccessMessage(null);
    setWarningMessage(null);
  };

  const handleSubmit = async () => {
    // Determine the recipient based on the selected type
    const recipient = recipientType === 'email' ? customEmail : selectedChatId;

    if (!recipient || !message) return;

    setIsSending(true);
    setSuccessMessage(null);
    setWarningMessage(null);

    try {
      const res = await fetch('/api/v1/public/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient, message }),
      });

      if (res.ok) {
        setSuccessMessage('پیام با موفقیت ارسال شد.');

        // If an email was sent, show an additional warning about the spam folder.
        if (recipientType === 'email') {
          setWarningMessage('اگر ایمیلی دریافت نکردید، لطفاً پوشه‌ی اسپم را هم بررسی کنید.');
        }

        // Reset the form fields
        setSelectedChatId('');
        setCustomEmail('');
        setMessage('');
      } else {
        setWarningMessage('خطا در ارسال پیام. لطفاً دوباره تلاش کنید.');
        console.error('Failed to send');
      }
    } catch (e) {
      setWarningMessage('یک خطای غیرمنتظره رخ داد.');
      console.error('Error sending message', e);
    } finally {
      setIsSending(false);
    }
  };

  // Check if the submit button should be disabled
  const isSubmitDisabled = isSending || !message || (recipientType === 'telegram' && !selectedChatId) || (recipientType === 'email' && !customEmail);

  return (
      <div dir={'rtl'} className="min-h-screen bg-slate-100 flex justify-center items-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6">
          <h1 className="text-3xl font-bold text-center text-slate-800">ارسال پیام</h1>

          {/* Display feedback alerts */}
          <div className="space-y-2">
            {successMessage && <Alert type="success" message={successMessage} />}
            {warningMessage && <Alert type="warning" message={warningMessage} />}
          </div>

          {/* Recipient Type Selector */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              گیرنده پیام
            </label>
            <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-200 p-1">
              <button onClick={() => handleRecipientTypeChange('telegram')} className={`w-full rounded-md py-2 text-sm font-semibold transition-colors ${recipientType === 'telegram' ? 'bg-white text-indigo-600 shadow' : 'text-slate-600 hover:bg-slate-300/50'}`}>
                حساب تلگرام
              </button>
              <button onClick={() => handleRecipientTypeChange('email')} className={`w-full rounded-md py-2 text-sm font-semibold transition-colors ${recipientType === 'email' ? 'bg-white text-indigo-600 shadow' : 'text-slate-600 hover:bg-slate-300/50'}`}>
                آدرس ایمیل
              </button>
            </div>
          </div>

          {/* Input Fields based on Recipient Type */}
          <div>
            {recipientType === 'telegram' ? (
                <div className="space-y-3">
                  <label htmlFor="telegram-user" className="block text-sm font-medium text-slate-700 mb-1">
                    انتخاب حساب
                  </label>
                  <select id="telegram-user" value={selectedChatId} onChange={(e) => setSelectedChatId(e.target.value)} className="w-full border border-slate-300 text-slate-900 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors">
                    <option value="">-- یک کاربر را انتخاب کنید --</option>
                    {users.map((u) => (
                        <option key={u.chat_id} value={u.chat_id}>
                          {u.full_name} ({u.username})
                        </option>
                    ))}
                  </select>
                  {/* Informational message for Telegram users */}
                  <div className="bg-blue-50 text-blue-800 p-3 rounded-md flex items-start gap-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0 mt-0.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                    </svg>
                    <p className="text-sm">
                      برای دریافت پیام در تلگرام، مطمئن شوید که قبلاً ربات ما را استارت کرده‌اید.
                    </p>
                  </div>
                </div>
            ) : (
                <div>
                  <label htmlFor="email-address" className="block text-sm font-medium text-slate-700 mb-1">
                    آدرس ایمیل
                  </label>
                  <input id="email-address" type="email" placeholder="someone@example.com" className="w-full border border-slate-300 text-slate-900 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors" value={customEmail} onChange={(e) => setCustomEmail(e.target.value)} />
                </div>
            )}
          </div>

          {/* Message Body Input */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
              متن پیام
            </label>
            <textarea id="message" rows={5} placeholder="متن پیام خود را اینجا بنویسید..." className="w-full border border-slate-300 text-slate-900 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors" value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>

          {/* Submit Button */}
          <button onClick={handleSubmit} disabled={isSubmitDisabled} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:bg-indigo-300 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500">
            {isSending ? 'در حال ارسال...' : 'ارسال پیام'}
          </button>
        </div>
      </div>
  );
}