import { useState } from 'react';
import AdditionalNotesInput from '../AdditionalNotesInput';

export default function AdditionalNotesInputExample() {
  const [notes, setNotes] = useState('');

  return (
    <div className="max-w-2xl p-6">
      <AdditionalNotesInput value={notes} onChange={setNotes} />
    </div>
  );
}
