// app/page.js
'use client';

// import {useEffect} from "react";

import {useEffect} from "react";

export default function HomePage() {
  // const [recipient, setRecipient] = useState('');
  // const [message, setMessage] = useState('');
  // const [status, setStatus] = useState({ loading: false, message: '', error: false });

  useEffect(() => {
    fetch('/api/v1/public/get-env').then(console.log)
  }, []);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setStatus({ loading: true, message: '', error: false });
  //
  //   try {
  //     const response = await fetch('/api/send', { // این آدرس به Spring Boot پراکسی می‌شود
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({ recipient, message }),
  //     });
  //
  //     const result = await response.json();
  //
  //     if (!response.ok) {
  //       throw new Error(result.message || 'خطایی در سرور رخ داد.');
  //     }
  //
  //     setStatus({ loading: false, message: result.message, error: false });
  //     setRecipient('');
  //     setMessage('');
  //
  //   } catch (error) {
  //     setStatus({ loading: false, message: error.message, error: true });
  //   }
  // };

  return (<div>env: {process.env.NEXT_PUBLIC_APP_ENV}</div>
      // <main className="flex items-center justify-center min-h-screen bg-gray-100 font-sans">
      //   <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
      //     <h1 className="text-2xl font-bold text-center text-gray-800">ارسال پیام</h1>
      //
      //     <form onSubmit={handleSubmit} className="space-y-4">
      //       <div>
      //         <label htmlFor="recipient" className="block text-sm font-medium text-gray-700 text-right">
      //           ایمیل یا یوزرنیم تلگرام
      //         </label>
      //         <input
      //             id="recipient"
      //             type="text"
      //             value={recipient}
      //             onChange={(e) => setRecipient(e.target.value)}
      //             placeholder="@username or email@example.com"
      //             required
      //             className="w-full px-3 py-2 mt-1 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
      //         />
      //       </div>
      //       <div>
      //         <label htmlFor="message" className="block text-sm font-medium text-gray-700 text-right">
      //           متن پیام
      //         </label>
      //         <textarea
      //             id="message"
      //             value={message}
      //             onChange={(e) => setMessage(e.target.value)}
      //             rows="4"
      //             required
      //             className="w-full px-3 py-2 mt-1 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
      //         ></textarea>
      //       </div>
      //       <div>
      //         <button
      //             type="submit"
      //             disabled={status.loading}
      //             className="w-full px-4 py-2 font-bold text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring focus:ring-blue-300 disabled:bg-gray-400"
      //         >
      //           {status.loading ? 'در حال ارسال...' : 'ارسال'}
      //         </button>
      //       </div>
      //     </form>
      //
      //     {status.message && (
      //         <div
      //             className={`p-4 text-center rounded-md ${status.error ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}
      //         >
      //           <p>{status.message}</p>
      //         </div>
      //     )}
      //   </div>
      // </main>
  );
}