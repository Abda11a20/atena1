
import React from 'react';

class GlobalErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        console.error("Critical Application Error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    padding: '2rem',
                    textAlign: 'center',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#fff',
                    color: '#333'
                }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
                    <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Something went wrong</h1>
                    <p style={{ marginBottom: '1rem', color: '#666' }}>
                        The application encountered an error.
                    </p>

                    <div style={{
                        textAlign: 'left',
                        background: '#f1f5f9',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        overflow: 'auto',
                        maxWidth: '90%',
                        maxHeight: '400px',
                        marginBottom: '1.5rem',
                        fontSize: '0.85rem',
                        border: '1px solid #e2e8f0'
                    }}>
                        <p style={{ fontWeight: 'bold', color: '#dc2626', margin: '0 0 0.5rem 0' }}>
                            {this.state.error && this.state.error.toString()}
                        </p>
                        <pre style={{ margin: 0, opacity: 0.7, whiteSpace: 'pre-wrap' }}>
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </div>

                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#2563eb',
                            color: 'white',
                            border: 'none',
                            borderRadius: '0.5rem',
                            fontSize: '1rem',
                            cursor: 'pointer'
                        }}
                    >
                        Reload Page
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default GlobalErrorBoundary;
