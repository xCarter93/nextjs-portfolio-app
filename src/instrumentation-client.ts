import { initBotId } from "botid/client/core";

// The contact form's server action posts to the page it is on.
initBotId({ protect: [{ path: "/contact", method: "POST" }] });
