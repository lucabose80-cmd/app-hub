"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { Download, QrCode, X } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";

interface QrModalProps {
  appName: string;
  assetName: string;
  downloadUrl: string;
  qrDataUri: string;
  version: string | null;
}

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

async function closeTopLayer(dialog: HTMLDialogElement): Promise<void> {
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((animation) => animation.finished)),
        new Promise((resolve) => setTimeout(resolve, 2000)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  if (dialog.open) {
    dialog.close();
  }
}

export function QrModal({
  appName,
  assetName,
  downloadUrl,
  qrDataUri,
  version,
}: QrModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const dialogId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      void closeTopLayer(dialog);
    };
    dialog.addEventListener("cancel", handleCancel);

    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        void closeTopLayer(dialog);
      }
      pressedOutside = false;
    };

    if (!hasNativeClosedBy) {
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      if (!hasNativeClosedBy) {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, []);

  function openModal() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.removeAttribute("data-closing");
    dialog.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        className="hc-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.09] hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300 cursor-pointer"
      >
        <QrCode className="h-4 w-4 text-zinc-400" aria-hidden="true" />
        <span>QR-Code</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        className="qr-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="hc-dialog-panel rounded-3xl border border-white/12 bg-[#13161d] p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1
                id={titleId}
                className="text-lg font-semibold tracking-tight text-zinc-50"
              >
                {appName} auf dem Handy laden
              </h1>
              <p className="mt-1 text-xs text-zinc-400">
                QR-Code mit der Smartphone-Kamera scannen
                {version ? ` · ${version}` : ""}
              </p>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Dialog schließen"
              onClick={() => {
                if (dialogRef.current) {
                  void closeTopLayer(dialogRef.current);
                }
              }}
              className="hc-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex justify-center">
            <div className="rounded-2xl bg-white p-3.5 shadow-sm">
              <Image
                src={qrDataUri}
                alt={`QR-Code für den direkten APK-Download von ${appName}`}
                width={224}
                height={224}
                unoptimized
                className="h-52 w-52 sm:h-56 sm:w-56"
              />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#0c0e13] px-3 py-2">
              <span className="truncate font-mono text-xs text-zinc-400">
                {downloadUrl}
              </span>
              <CopyButton value={downloadUrl} label="Link" className="shrink-0" />
            </div>

            <a
              href={downloadUrl}
              download={assetName}
              className="hc-btn flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{assetName} direkt herunterladen</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
