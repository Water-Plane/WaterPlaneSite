'use client';

import { useState } from 'react';
import { sendEnquiry, type Enquiry } from '@/lib/contact';
import { CONTACT_EMAIL, CONTACT_URL, SERVICES } from '@/lib/content';

const UNSURE = 'Not sure yet';

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await sendEnquiry(Object.fromEntries(new FormData(e.currentTarget)) as unknown as Enquiry);
    setOpened(true);
  };

  return (
    // The action keeps the form usable before scripts load
    <form onSubmit={submit} action={CONTACT_URL} method="post" encType="text/plain" className="grid gap-6 sm:grid-cols-2 md:gap-7">
      <label className="field">
        Name
        <input name="name" type="text" autoComplete="name" maxLength={100} required />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="field sm:col-span-2">
        Service
        <select name="service" defaultValue={UNSURE}>
          <option>{UNSURE}</option>
          {SERVICES.map((s) => <option key={s.id}>{s.title.replace(/\.$/, '')}</option>)}
        </select>
      </label>
      <label className="field sm:col-span-2">
        What do you need?
        <textarea name="message" rows={6} maxLength={1500} required />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn w-full sm:w-auto">Write email</button>
        <p role="status" className="mt-4 max-w-[52ch] text-[16px] leading-[1.5] text-soft">
          {opened
            ? `Your email app should now be open with your message. Press send there to reach us. If nothing opened, write to ${CONTACT_EMAIL}.`
            : 'This opens your email app with your message filled in, ready to send.'}
        </p>
      </div>
    </form>
  );
}
