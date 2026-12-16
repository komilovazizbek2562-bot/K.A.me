import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Prevents unexpected runtime DOM errors from blanking the entire portfolio.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#05060a] px-6 text-center text-white">
          <p className="font-mono-tech text-xs tracking-[0.2em] text-blue-400 uppercase">
            Display Recovery
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            Something interrupted the experience.
          </h1>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full border border-blue-400/40 bg-blue-500/20 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-500/30"
          >
            Reload Portfolio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

