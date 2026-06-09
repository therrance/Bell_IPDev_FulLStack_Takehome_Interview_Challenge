import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert, { type AlertColor } from "@mui/material/Alert";

interface Feedback {
  message: string;
  severity: AlertColor;
}

interface FeedbackContextValue {
  notify: (message: string, severity?: AlertColor) => void;
}

const FeedbackContext = createContext<FeedbackContextValue | undefined>(
  undefined,
);

/** Provides a single app-wide snackbar for transient success/error messages. */
export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [open, setOpen] = useState(false);

  const notify = useCallback(
    (message: string, severity: AlertColor = "success") => {
      setFeedback({ message, severity });
      setOpen(true);
    },
    [],
  );

  return (
    <FeedbackContext.Provider value={{ notify }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        {feedback ? (
          <Alert
            onClose={() => setOpen(false)}
            severity={feedback.severity}
            variant="filled"
          >
            {feedback.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </FeedbackContext.Provider>
  );
}

export function useFeedback(): FeedbackContextValue {
  const context = useContext(FeedbackContext);
  if (!context) {
    throw new Error("useFeedback must be used within a FeedbackProvider");
  }
  return context;
}
