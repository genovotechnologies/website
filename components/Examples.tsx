import React, { useState } from 'react';
import { FileText, LockKeyhole, CheckCircle2 } from 'lucide-react';

export function AgentExample() {
  const [write, setWrite] = useState(false);
  return (
    <div className="example agent">
      <div>
        <strong>Agent permissions</strong>
        <label>
          Allow edits
          <input type="checkbox" role="switch" checked={write} onChange={(e) => setWrite(e.target.checked)} />
        </label>
        <p>
          <FileText size={18} />
          Read notes.md{' '}
          <span>
            <CheckCircle2 size={16} />
            Allowed
          </span>
        </p>
        <p>
          {' '}
          <FileText size={18} />
          Edit notes.md{' '}
          <span aria-live="polite" className={write ? '' : 'blocked'}>
            {write ? (
              <>
                <CheckCircle2 size={16} />
                Allowed
              </>
            ) : (
              <>
                <LockKeyhole size={15} />
                Blocked
              </>
            )}
          </span>
        </p>
      </div>
    </div>
  );
}

export function DataExample() {
  const [batch, setBatch] = useState(0);
  const counts = [
    [45, 35, 20],
    [62, 36, 2],
  ];
  return (
    <div className="example sample">
      <div>
        <strong>Sample road scenes</strong>
        <div className="segments">
          {['Original', 'New batch'].map((name, i) => (
            <button key={name} aria-pressed={i === batch} onClick={() => setBatch(i)}>
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {['Daylight', 'Dusk', 'Night'].map((name, i) => (
            <div className="bar" key={name}>
              {name}
              <i style={{ width: counts[batch][i] + '%' }} />
              <b>{counts[batch][i]}%</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Handwritten examples with integer amounts in cents, not a live converter.
export function MigrationExample() {
  const [go, setGo] = useState(false);
  return (
    <div className="example migration">
      <div>
        <strong>Sample calculation</strong>
        <div className="segments">
          <button aria-pressed={!go} onClick={() => setGo(false)}>
            COBOL
          </button>
          <button aria-pressed={go} onClick={() => setGo(true)}>
            Go
          </button>
        </div>
        <pre aria-live="polite">
          <code>
            {go
              ? 'price := 1200\nquantity := 3\ntotal := price * quantity'
              : 'MOVE 1200 TO ITEM-PRICE.\nMOVE 3 TO QUANTITY.\nCOMPUTE TOTAL =\n  ITEM-PRICE * QUANTITY.'}
          </code>
        </pre>
        <div className="sample-total">
          Total <b>3,600 cents</b>
        </div>
      </div>
    </div>
  );
}
