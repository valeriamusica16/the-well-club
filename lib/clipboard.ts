import { toast } from "sonner";

export async function copyLink(url: string) {
  try {
    await navigator.clipboard.writeText(url);
    toast.info("Enlace copiado", { description: url });
  } catch {
    toast.info("Copia este enlace", { description: url });
  }
}
