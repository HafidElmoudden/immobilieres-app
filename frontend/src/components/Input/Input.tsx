import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from 'react';
import './Input.css';

interface BaseInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement>, BaseInputProps {
  as?: 'input';
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, BaseInputProps {
  as: 'textarea';
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>, BaseInputProps {
  as: 'select';
}

type FormInputProps = InputProps | TextareaProps | SelectProps;

export function Input({
  label,
  error,
  helperText,
  fullWidth = false,
  className = '',
  as = 'input',
  ...props
}: FormInputProps) {
  const Tag = as;
  const containerClasses = ['input-container', fullWidth ? 'input-container--full' : ''].filter(Boolean).join(' ');
  const inputClasses = ['input', error ? 'input--error' : '', className].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {label && <label className="input-label">{label}</label>}
      <Tag className={inputClasses} {...props as any} />
      {error && <span className="input-error">{error}</span>}
      {helperText && !error && <span className="input-helper">{helperText}</span>}
    </div>
  );
}
