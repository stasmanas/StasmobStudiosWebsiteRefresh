import { Component, type ErrorInfo, type ReactNode } from "react";

interface SilentBoundaryProps {
  children: ReactNode;
}

interface SilentBoundaryState {
  failed: boolean;
}

/**
 * Keeps a non-essential widget (toasts, overlays) from taking down the page.
 * If it throws — for example on an engine missing an API it expects — it simply
 * renders nothing and the site carries on.
 */
export class SilentBoundary extends Component<SilentBoundaryProps, SilentBoundaryState> {
  state: SilentBoundaryState = { failed: false };

  static getDerivedStateFromError(): SilentBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.warn("Non-essential widget disabled:", error.message, info.componentStack);
    }
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
