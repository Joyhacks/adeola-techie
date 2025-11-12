import { supabase } from "@/integrations/supabase/client";

// Generate a session ID for tracking (stored in sessionStorage)
const getSessionId = () => {
  let sessionId = sessionStorage.getItem("analytics_session_id");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem("analytics_session_id", sessionId);
  }
  return sessionId;
};

export const trackProjectView = async (projectId: string) => {
  try {
    await supabase.from("project_analytics").insert({
      project_id: projectId,
      event_type: "view",
      session_id: getSessionId(),
      user_agent: navigator.userAgent,
    });
  } catch (error) {
    console.error("Error tracking project view:", error);
  }
};

export const trackProjectClick = async (projectId: string) => {
  try {
    await supabase.from("project_analytics").insert({
      project_id: projectId,
      event_type: "click",
      session_id: getSessionId(),
      user_agent: navigator.userAgent,
    });
  } catch (error) {
    console.error("Error tracking project click:", error);
  }
};
