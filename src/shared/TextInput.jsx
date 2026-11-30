import { C } from '../core/colors.js';

// Padanan appInputDecoration(): ikon prefix opsional, suffix opsional, bisa multiline.
export default function TextInput({ icon: Icon, suffix, multiline, rows = 2, ...props }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <div className="input-wrap">
      {Icon && <Icon size={17} color={C.muted} className="input-prefix" />}
      <Tag
        className={`input ${Icon ? 'has-prefix' : ''} ${suffix ? 'has-suffix' : ''}`}
        rows={multiline ? rows : undefined}
        {...props}
      />
      {suffix && <div className="input-suffix">{suffix}</div>}
    </div>
  );
}
