export async function registerWebMCP() {
  if (!("modelContext" in navigator)) {
    console.log("WebMCP not supported");
    return;
  }

  // Register tools here
}