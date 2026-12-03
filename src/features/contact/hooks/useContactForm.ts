'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { emailjsConfig } from '@/config/emailjs';

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

export type ContactFormStatus = 'idle' | 'loading' | 'success' | 'error';

const INITIAL_FORM_DATA: ContactFormData = {
  name: '',
  email: '',
  projectType: 'Web Application / SaaS',
  budget: '',
  message: '',
};

/**
 * Manages contact form state and submits inquiries via EmailJS.
 */
export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [status, setStatus] = useState<ContactFormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const updateField = <K extends keyof ContactFormData>(field: K, value: ContactFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and project message.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const fullMessage = `Project Type: ${formData.projectType}\nBudget Range: ${formData.budget || 'Not specified'}\n\nMessage:\n${formData.message}`;
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.projectType,
          message: fullMessage,
        },
        emailjsConfig.publicKey
      );

      setStatus('success');
      setFormData(INITIAL_FORM_DATA);
    } catch {
      setStatus('error');
      setErrorMessage('Failed to send message. Please email directly at dsriharik8432@gmail.com.');
    }
  };

  return {
    formData,
    status,
    errorMessage,
    updateField,
    handleSubmit,
  };
}
