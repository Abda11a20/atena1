import React from 'react';

const Input = ({ label, error, className = '', id, ...props }) => {
    return (
        <div className={`input-group ${className}`} style={{ marginBottom: '1rem' }}>
            {label && (
                <label htmlFor={id || props.name} style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                    {label}
                </label>
            )}
            <input
                id={id || props.name}
                style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${error ? 'var(--error-color)' : 'var(--border-color)'}`,
                    outline: 'none',
                    backgroundColor: 'var(--surface-color)',
                    color: 'var(--text-primary)',
                    transition: 'border-color 0.2s',
                    fontFamily: 'inherit'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
                onBlur={(e) => e.target.style.borderColor = error ? 'var(--error-color)' : 'var(--border-color)'}
                {...props}
            />
            {error && <span style={{ color: 'var(--error-color)', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>{error}</span>}
        </div>
    );
};

export default Input;
