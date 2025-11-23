import { realtimeMiddleware } from "@inngest/realtime/middleware"
import { Inngest } from "inngest"

// Create a client to send and receive events
export const inngest = new Inngest({
  id: "s2c",
  middleware: [realtimeMiddleware()],
})
