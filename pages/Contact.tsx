import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Page } from '../components/Page';
import { submitForm, FORM_ERROR_MESSAGE } from '../forms';

export default function Contact() {
  const [state, setState] = useState<'ready' | 'sending' | 'sent' | 'error'>('ready');

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState('sending');
    try {
      await submitForm({
        name: String(data.get('name')),
        email: String(data.get('email')),
        organization: String(data.get('organization')),
        message: String(data.get('message')),
        from_name: 'Genovo Technologies Contact Form',
        subject: 'New inquiry from ' + data.get('name'),
      });
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <Page
      title="Get in touch"
      description="Ask about a product, discuss an engineering project, or propose a research collaboration."
    >
      <div className="contact-layout">
        {state === 'sent' ? (
          <div role="status">
            <h2 className="flex gap-3 items-center text-2xl">
              <Check color="var(--accent)" /> Message sent
            </h2>
            <button className="inline-link mt-6" onClick={() => setState('ready')}>
              Send another message <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <form onSubmit={send}>
            <label>
              Full name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" autoComplete="email" type="email" required />
            </label>
            <label>
              Organisation (optional)
              <input name="organization" autoComplete="organization" />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required />
            </label>
            {state === 'error' && (
              <p role="alert" className="text-red-700">
                {FORM_ERROR_MESSAGE}
              </p>
            )}
            <button className="btn primary" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending…' : 'Send message'} <ArrowRight size={18} />
            </button>
          </form>
        )}
        <aside>
          <a href="mailto:info@genovotech.com">info@genovotech.com</a>
        </aside>
      </div>
    </Page>
  );
}
