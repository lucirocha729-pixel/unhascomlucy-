import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Application error caught by ErrorBoundary:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#060504] px-4 text-center text-[#F7F2E8]">
          <div className="max-w-md rounded-3xl border border-[#D4AF37]/35 bg-[#120D08] p-8 shadow-2xl">
            <h1 className="font-display text-3xl text-[#F5DFA0]">
              Algo inesperado aconteceu
            </h1>
            <p className="mt-3 text-sm text-[#D6C7AF]">
              Recarregue a página para continuar navegando no site Unhas com Lucy.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-gold-luxury mt-6 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
