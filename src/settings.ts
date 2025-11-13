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
  ticketUrls?: string[];
}

// Elementos do DOM
const saveCredentialsBtn = document.getElementById(
  "saveCredentialsBtn"
) as HTMLButtonElement;
const saveUrlsBtn = document.getElementById("saveUrlsBtn") as HTMLButtonElement;
const saveAllBtn = document.getElementById("saveAllBtn") as HTMLButtonElement;
const clearBtn = document.getElementById("clearBtn") as HTMLButtonElement;
const backBtn = document.getElementById("backBtn") as HTMLButtonElement;
const addUrlBtn = document.getElementById("addUrlBtn") as HTMLButtonElement;
const urlsContainer = document.getElementById(
  "urlsContainer"
) as HTMLDivElement;
const statusDiv = document.getElementById("status") as HTMLDivElement;
const appNameEl = document.getElementById("appName") as HTMLHeadingElement;
const appVersionEl = document.getElementById(
  "appVersion"
) as HTMLParagraphElement;

// Elementos do formulário
const supabaseUrlInput = document.getElementById(
  "supabaseUrl"
) as HTMLInputElement;
const supabaseKeyInput = document.getElementById(
  "supabaseKey"
) as HTMLInputElement;
const supabaseServiceKeyInput = document.getElementById(
  "supabaseServiceKey"
) as HTMLInputElement;
const toggleKeyBtn = document.getElementById("toggleKey") as HTMLButtonElement;
const toggleServiceKeyBtn = document.getElementById(
  "toggleServiceKey"
) as HTMLButtonElement;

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

// Função para validar URL do Supabase
function isValidSupabaseUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return (
      urlObj.hostname.includes("supabase.co") ||
      urlObj.hostname.includes("localhost")
    );
  } catch {
    return false;
  }
}

// Função para validar URL genérica
function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Variável para controlar o índice das URLs
let urlIndex = 1;

// Função para adicionar um novo campo de URL
function addUrlField(url: string = ""): void {
  const urlField = document.createElement("div");
  urlField.className = "field has-addons url-field";
  urlField.setAttribute("data-url-index", urlIndex.toString());

  urlField.innerHTML = `
    <div class="control is-expanded">
      <input class="input is-small" type="url" placeholder="https://seu-znuny.com ou https://seu-invgate.com" data-url-input value="${url}">
    </div>
    <div class="control">
      <button type="button" class="button is-danger is-small" data-remove-url>
        <span class="icon is-small">
          <i class='bx bx-x'></i>
        </span>
      </button>
    </div>
  `;

  urlsContainer.appendChild(urlField);

  // Adicionar evento de remoção
  const removeBtn = urlField.querySelector(
    "[data-remove-url]"
  ) as HTMLButtonElement;
  removeBtn?.addEventListener("click", () => {
    urlField.remove();
    updateRemoveButtons();
  });

  urlIndex++;
  updateRemoveButtons();
}

// Função para atualizar visibilidade dos botões de remover
function updateRemoveButtons(): void {
  const urlFields = urlsContainer.querySelectorAll(".url-field");
  urlFields.forEach((field, index) => {
    const removeBtn = field.querySelector(
      "[data-remove-url]"
    ) as HTMLButtonElement;
    if (removeBtn) {
      removeBtn.style.display = urlFields.length > 1 ? "block" : "none";
    }
  });
}

// Função para coletar todas as URLs
function getTicketUrls(): string[] {
  const urlInputs = urlsContainer.querySelectorAll(
    "[data-url-input]"
  ) as NodeListOf<HTMLInputElement>;
  const urls: string[] = [];

  urlInputs.forEach((input) => {
    const url = input.value.trim();
    if (url && isValidUrl(url)) {
      urls.push(url);
    }
  });

  return urls;
}

// Botão adicionar URL
addUrlBtn?.addEventListener("click", () => {
  addUrlField();
});

// Toggle de visibilidade de senha
toggleKeyBtn?.addEventListener("click", () => {
  const type = supabaseKeyInput.type === "password" ? "text" : "password";
  supabaseKeyInput.type = type;
  const icon = toggleKeyBtn.querySelector("i");
  if (icon) {
    icon.className = type === "password" ? "bx bx-show" : "bx bx-hide";
  }
});

toggleServiceKeyBtn?.addEventListener("click", () => {
  const type =
    supabaseServiceKeyInput.type === "password" ? "text" : "password";
  supabaseServiceKeyInput.type = type;
  const icon = toggleServiceKeyBtn.querySelector("i");
  if (icon) {
    icon.className = type === "password" ? "bx bx-show" : "bx bx-hide";
  }
});

// Voltar para o popup
backBtn?.addEventListener("click", () => {
  window.location.href = "popup.html";
});

// Salvar apenas credenciais do Supabase
saveCredentialsBtn?.addEventListener("click", async (): Promise<void> => {
  try {
    // Validar campos obrigatórios
    if (!supabaseUrlInput.value || !supabaseKeyInput.value) {
      showStatus("✗ Preencha a URL e a Anon Key", "error");
      return;
    }

    // Validar URL
    if (!isValidSupabaseUrl(supabaseUrlInput.value)) {
      showStatus("✗ URL do Supabase inválida", "error");
      return;
    }

    const timestamp = new Date().toLocaleString("pt-BR");

    const credentials: SupabaseCredentials = {
      url: supabaseUrlInput.value.trim(),
      anonKey: supabaseKeyInput.value.trim(),
    };

    if (supabaseServiceKeyInput.value.trim()) {
      credentials.serviceKey = supabaseServiceKeyInput.value.trim();
    }

    // Manter URLs existentes se houver
    const existingData = await chrome.storage.sync.get(["ticketUrls"]);

    const data: StorageData = {
      lastSaved: timestamp,
      supabaseCredentials: credentials,
      ticketUrls: existingData.ticketUrls || [],
      config: {
        enabled: true,
        timestamp: timestamp,
        supabase: credentials,
      },
    };

    await chrome.storage.sync.set(data);

    console.log("Credenciais salvas:", credentials);
    showStatus("✓ Credenciais do Supabase salvas!", "success");
  } catch (error) {
    showStatus("✗ Erro ao salvar credenciais", "error");
    console.error("Erro:", error);
  }
});

// Salvar apenas URLs do sistema de tickets
saveUrlsBtn?.addEventListener("click", async (): Promise<void> => {
  try {
    const ticketUrls = getTicketUrls();

    if (ticketUrls.length === 0) {
      showStatus("✗ Adicione pelo menos uma URL válida", "error");
      return;
    }

    const timestamp = new Date().toLocaleString("pt-BR");

    // Manter credenciais existentes se houver
    const existingData = await chrome.storage.sync.get([
      "supabaseCredentials",
      "config",
    ]);

    const data: StorageData = {
      lastSaved: timestamp,
      supabaseCredentials: existingData.supabaseCredentials,
      ticketUrls: ticketUrls,
      config: existingData.config || {
        enabled: true,
        timestamp: timestamp,
      },
    };

    await chrome.storage.sync.set(data);

    console.log("URLs salvas:", ticketUrls);
    showStatus(`✓ ${ticketUrls.length} URL(s) salva(s)!`, "success");
  } catch (error) {
    showStatus("✗ Erro ao salvar URLs", "error");
    console.error("Erro:", error);
  }
});

// Salvar tudo (credenciais + URLs)
saveAllBtn?.addEventListener("click", async (): Promise<void> => {
  try {
    // Validar campos obrigatórios das credenciais
    if (!supabaseUrlInput.value || !supabaseKeyInput.value) {
      showStatus("✗ Preencha a URL e a Anon Key do Supabase", "error");
      return;
    }

    // Validar URL do Supabase
    if (!isValidSupabaseUrl(supabaseUrlInput.value)) {
      showStatus("✗ URL do Supabase inválida", "error");
      return;
    }

    const timestamp = new Date().toLocaleString("pt-BR");

    const credentials: SupabaseCredentials = {
      url: supabaseUrlInput.value.trim(),
      anonKey: supabaseKeyInput.value.trim(),
    };

    if (supabaseServiceKeyInput.value.trim()) {
      credentials.serviceKey = supabaseServiceKeyInput.value.trim();
    }

    // Coletar URLs do sistema de tickets
    const ticketUrls = getTicketUrls();

    console.log("URLs coletadas:", ticketUrls);

    const data: StorageData = {
      lastSaved: timestamp,
      supabaseCredentials: credentials,
      ticketUrls: ticketUrls,
      config: {
        enabled: true,
        timestamp: timestamp,
        supabase: credentials,
      },
    };

    await chrome.storage.sync.set(data);

    // Verificar salvamento
    const saved = await chrome.storage.sync.get(["ticketUrls"]);
    console.log("URLs salvas no storage:", saved.ticketUrls);

    showStatus(
      `✓ Credenciais e ${ticketUrls.length} URL(s) salvas!`,
      "success"
    );
  } catch (error) {
    showStatus("✗ Erro ao salvar tudo", "error");
    console.error("Erro:", error);
  }
});

// Limpar configuração
clearBtn.addEventListener("click", async (): Promise<void> => {
  try {
    await chrome.storage.sync.clear();
    supabaseUrlInput.value = "";
    supabaseKeyInput.value = "";
    supabaseServiceKeyInput.value = "";

    // Limpar campos de URL
    const urlFields = urlsContainer.querySelectorAll(".url-field");
    urlFields.forEach((field, index) => {
      if (index > 0) {
        field.remove();
      } else {
        const input = field.querySelector(
          "[data-url-input]"
        ) as HTMLInputElement;
        if (input) input.value = "";
      }
    });
    urlIndex = 1;
    updateRemoveButtons();

    showStatus("✓ Credenciais limpas!", "success");
  } catch (error) {
    showStatus("✗ Erro ao limpar credenciais", "error");
    console.error("Erro:", error);
  }
});

// Carregar informações do manifest
function loadManifestInfo(): void {
  const manifest = chrome.runtime.getManifest();
  if (appNameEl) {
    appNameEl.textContent = manifest.name;
  }
  if (appVersionEl) {
    appVersionEl.textContent = `v${manifest.version}`;
  }
  // Atualizar título da página também
  document.title = `Configurações - ${manifest.name}`;
}

// Carregar credenciais salvas
async function loadSavedCredentials(): Promise<void> {
  try {
    const result: StorageData = await chrome.storage.sync.get([
      "supabaseCredentials",
      "ticketUrls",
      "lastSaved",
    ]);

    if (result.supabaseCredentials) {
      supabaseUrlInput.value = result.supabaseCredentials.url || "";
      supabaseKeyInput.value = result.supabaseCredentials.anonKey || "";
      supabaseServiceKeyInput.value =
        result.supabaseCredentials.serviceKey || "";
    }

    // Carregar URLs salvas
    if (result.ticketUrls && result.ticketUrls.length > 0) {
      console.log("Carregando URLs salvas:", result.ticketUrls);

      // Limpar campo inicial
      const firstInput = urlsContainer.querySelector(
        "[data-url-input]"
      ) as HTMLInputElement;
      if (firstInput) {
        firstInput.value = result.ticketUrls[0];
      }

      // Adicionar campos adicionais
      for (let i = 1; i < result.ticketUrls.length; i++) {
        addUrlField(result.ticketUrls[i]);
      }
    } else {
      console.log("Nenhuma URL salva encontrada");
    }

    if (result.lastSaved) {
      showStatus(`Última configuração: ${result.lastSaved}`, "success");
    }
  } catch (error) {
    console.error("Erro ao carregar credenciais:", error);
  }
}

// Carregar dados salvos ao abrir o popup
document.addEventListener("DOMContentLoaded", async (): Promise<void> => {
  // Carregar informações do manifest
  loadManifestInfo();

  // Carregar credenciais salvas
  await loadSavedCredentials();
});
