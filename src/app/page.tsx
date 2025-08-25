"use client";

import { useState } from 'react';

// --- Type Definitions ---
interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  helperText?: string;
}

// Defines the structure of a successful API response
interface SmsApiResponse {
  status: string;
  sms: {
    status: string;
    reason: string;
  }[];
  transactionId: string;
  statusCode: string;
  reason: string;
}

// Main component for the SMS Sender application
export default function SmsSender() {
  const [formData, setFormData] = useState({
    userid: 'HostpinDev',
    password: '',
    senderid: 'SENDER',
    mobile: '',
    msg: '',
  });
  
  // FIX: Used the specific SmsApiResponse type instead of 'any'
  const [response, setResponse] = useState<SmsApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResponse(null);
    setError(null);

    try {
      const res = await fetch('/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || `API Error: ${res.status}`);
      }

      setResponse(result);
    } catch (err) {
      // FIX: Type-safe error handling instead of using 'any'
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center font-sans text-white">
      <div className="w-full max-w-lg p-8 space-y-8 bg-gray-800 rounded-2xl shadow-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-cyan-400">SMS Portal Tester</h1>
          <p className="text-gray-400 mt-2">Send SMS messages via HostPinnacle API</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="User ID" name="userid" value={formData.userid} onChange={handleChange} />
            <InputField label="Password" name="password" type="password" value={formData.password} onChange={handleChange} required />
          </div>

          <InputField label="Sender ID" name="senderid" value={formData.senderid} onChange={handleChange} required />

          <InputField
            label="Mobile Numbers"
            name="mobile"
            placeholder="e.g., 2547...,2547..."
            value={formData.mobile}
            onChange={handleChange}
            required
            helperText="Comma-separated list of mobile numbers."
          />

          <div>
            <label htmlFor="msg" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
            <textarea
              id="msg"
              name="msg"
              rows={4}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
              value={formData.msg}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 font-semibold text-gray-900 bg-cyan-400 rounded-lg hover:bg-cyan-500 disabled:bg-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition duration-300 ease-in-out transform hover:scale-105"
          >
            {isLoading ? 'Sending...' : 'Send SMS'}
          </button>
        </form>

        {response && (
          <div className="mt-6 p-4 bg-green-900/50 border border-green-700 rounded-lg">
            <h3 className="text-lg font-semibold text-green-300">Success</h3>
            <pre className="mt-2 text-sm text-green-200 whitespace-pre-wrap">{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}
        {error && (
          <div className="mt-6 p-4 bg-red-900/50 border border-red-700 rounded-lg">
            <h3 className="text-lg font-semibold text-red-300">Error</h3>
            <p className="mt-2 text-sm text-red-200">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const InputField: React.FC<InputFieldProps> = ({ label, name, type = 'text', value, onChange, required = false, placeholder = '', helperText = '' }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    <input
      id={name}
      name={name}
      type={type}
      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
    />
    {helperText && <p className="mt-2 text-xs text-gray-500">{helperText}</p>}
  </div>
);
