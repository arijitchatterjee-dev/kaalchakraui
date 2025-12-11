// src/components/common/ErrorBoundary.jsx
import React from "react";

/**
 * Catches render/runtime errors in children and shows fallback UI
 * instead of crashing the whole app.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so next render shows fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to monitoring here later (Sentry, etc)
    console.error("ErrorBoundary caught error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
          <div className="bg-white shadow-xl rounded-lg p-6 max-w-md w-full">
            <h2 className="text-lg font-semibold mb-2 text-red-600">
              Something went wrong.
            </h2>
            <p className="text-xs text-gray-600 mb-3">
              The admin UI crashed while rendering. You can try reloading.
            </p>
            <pre className="text-[10px] bg-gray-100 p-2 rounded mb-3 overflow-x-auto">
              {this.state.error?.toString()}
            </pre>
            <button
              onClick={this.handleReset}
              className="px-4 py-1.5 rounded bg-indigo-600 text-white text-sm hover:bg-indigo-700"
            >
              Reload UI
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
