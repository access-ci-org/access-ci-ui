import { Component, Suspense, lazy } from "react";
import { ErrorBoundary } from "react-error-boundary";

const AsyncLoadedQABot = lazy(() =>
  import("@snf/access-qa-bot").then((module) => ({
    default: module.QABot,
  })),
);

export class QABot extends Component {
  render() {
    const {
      welcome,
      isLoggedIn,
      open,
      onOpenChange,
      apiKey,
      embedded,
      loginUrl,
      userEmail,
      userName,
      accessId,
      scopeSlug,
      headerTitle,
      inputPlaceholder,
      onAnalyticsEvent,
      qaEndpoint,
      ratingEndpoint,
      botRef,
    } = this.props;

    // Support environment variable if apiKey is not provided via props
    const botApiKey = apiKey || import.meta.env.VITE_QA_BOT_API_KEY || null;

    if (!botApiKey) {
      console.error("QA Bot: No valid API key provided");
      return null;
    }

    // Detect login state if not provided via props
    const loggedIn =
      isLoggedIn !== undefined
        ? isLoggedIn
        : document.cookie.split("; ").includes("SESSaccesscisso=1");

    return (
      <ErrorBoundary>
        <Suspense fallback={null}>
        <AsyncLoadedQABot
          ref={botRef}
          welcome={welcome}
          isLoggedIn={loggedIn}
          open={open}
          onOpenChange={onOpenChange}
          embedded={embedded === true}
          apiKey={botApiKey}
          loginUrl={loginUrl}
          userEmail={userEmail}
          userName={userName}
          accessId={accessId}
          scopeSlug={scopeSlug}
          headerTitle={headerTitle}
          inputPlaceholder={inputPlaceholder}
          onAnalyticsEvent={onAnalyticsEvent}
          qaEndpoint={qaEndpoint}
          ratingEndpoint={ratingEndpoint}
        />
        </Suspense>
      </ErrorBoundary>
    );
  }
}
