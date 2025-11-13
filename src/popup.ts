// Interfaces para tipagem
interface SupabaseCredentials {
  url: string;
  anonKey: string;
  serviceKey?: string;
}

interface StorageConfig {
  enabled: boolean;
  timestamp: string;
  supabase?: SupabaseCredentials;
}

interface StorageData {
  lastSaved?: string;
  config?: StorageConfig;
  supabaseCredentials?: SupabaseCredentials;
}

// Elementos do DOM
const settingsBtn = document.getElementById("settingsBtn") as HTMLButtonElement;
const refreshBtn = document.getElementById("refreshBtn") as HTMLButtonElement;
const statusDiv = document.getElementById("status") as HTMLDivElement;
const connectionStatus = document.getElementById(
  "connectionStatus"
) as HTMLParagraphElement;
const appNameEl = document.getElementById("appName") as HTMLHeadingElement;
const appVersionEl = document.getElementById(
  "appVersion"
) as HTMLParagraphElement;

// Função para exibir status
function showStatus(
  message: string,
  type: "success" | "error" = "success"
): void {
  statusDiv.textContent = message;
  statusDiv.className = type === "success" ? "is-success" : "is-danger";

  setTimeout(() => {
    statusDiv.textContent = "";
    statusDiv.className = "";
  }, 3000);
}

// Navegar para configurações
settingsBtn?.addEventListener("click", () => {
  window.location.href = "settings.html";
});

// Atualizar status
refreshBtn?.addEventListener("click", async () => {
  await checkConnectionStatus();
  showStatus("✓ Status atualizado!", "success");
});

// Verificar status de conexão
async function checkConnectionStatus(): Promise<void> {
  try {
    const result: StorageData = await chrome.storage.sync.get([
      "supabaseCredentials",
      "lastSaved",
    ]);

    if (result.supabaseCredentials && result.supabaseCredentials.url) {
      if (connectionStatus) {
        connectionStatus.innerHTML = `<i class='bx bx-check-circle'></i> Conectado ao Supabase`;
        connectionStatus.parentElement?.classList.remove("is-info");
        connectionStatus.parentElement?.classList.add("is-success");
      }
    } else {
      if (connectionStatus) {
        connectionStatus.innerHTML = `<i class='bx bx-info-circle'></i> Acesse as configurações para conectar ao Supabase.`;
        connectionStatus.parentElement?.classList.remove("is-success");
        connectionStatus.parentElement?.classList.add("is-info");
      }
    }
  } catch (error) {
    console.error("Erro ao verificar status:", error);
  }
}

// Carregar informações do manifest
function loadManifestInfo(): void {
  const manifest = chrome.runtime.getManifest();
  if (appNameEl) {
    appNameEl.textContent = manifest.name;
  }
  if (appVersionEl) {
    appVersionEl.textContent = `v${manifest.version}`;
  }
  document.title = manifest.name;
}

// Carregar dados ao abrir o popup
document.addEventListener("DOMContentLoaded", async (): Promise<void> => {
  loadManifestInfo();
  await checkConnectionStatus();
});
