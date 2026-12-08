import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error state is handled by the fallback UI
  }

  handleReset = () => {
    this.setState({ hasError: false });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-xl px-6 py-20 text-center space-y-5">
          <p className="font-mono text-xs text-[#9BB8CE]">Display Recovery</p>
          <h2 className="font-display text-2xl font-medium text-[#ECEAE4]">
            Something went wrong loading this section.
          </h2>
          <p className="text-sm text-[#C4CBD3] leading-relaxed">
            Return to the overview to reload the page cleanly.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-[#D4F833] text-[#101214] rounded-sm hover:bg-[#e1ff5c] transition-colors cursor-pointer"
          >
            Return to Overview
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
