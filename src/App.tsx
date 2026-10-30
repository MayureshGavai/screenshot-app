import { useEffect, useState } from "react";
import RegionSelector from "./components/RegionSelector";
import ScreenshotEditor, {
  type RectangleAnnotation,
} from "./components/ScreenshotEditor";
import { captureScreen } from "./services/screenshotService";

type ScreenSource = {
  id: string;
  name: string;
  thumbnail: string;
};

const App = () => {
  const [sources, setSources] = useState<ScreenSource[]>([]);
  const [selectedSourceId, setSelectedSourceId] = useState("");
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState("");
  const [isLoadingSources, setIsLoadingSources] = useState(true);
  const [isRefreshingSources, setIsRefreshingSources] = useState(false);
  const [isCropMode, setIsCropMode] = useState(false);
  const [originalScreenshot, setOriginalScreenshot] = useState<string | null>(
    null,
  );
  const [isEditMode, setIsEditMode] = useState(false);
  const [, setAnnotations] = useState<RectangleAnnotation[]>([]);

  const loadSources = async (isRefresh = false) => {
    if (isRefresh) {
      setError(null);
      setIsRefreshingSources(true);
    }

    try {
      const availableSources = await window.electronAPI.getScreenSources();

      const filteredSources = availableSources.filter(
        (source) => source.name.toLowerCase() !== "snapmark",
      );

      setSources(filteredSources);

      setSelectedSourceId((currentId) => {
        if (filteredSources.some((source) => source.id === currentId)) {
          return currentId;
        }

        const defaultScreen = filteredSources.find((source) =>
          source.name.toLowerCase().includes("entire screen"),
        );

        return defaultScreen?.id ?? filteredSources[0]?.id ?? "";
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load available screens and windows",
      );
    } finally {
      setIsLoadingSources(false);
      setIsRefreshingSources(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchSources = async () => {
      try {
        const availableSources = await window.electronAPI.getScreenSources();

        if (!isMounted) return;

        const filteredSources = availableSources.filter(
          (source) => source.name.toLowerCase() !== "snapmark",
        );

        setSources(filteredSources);

        setSelectedSourceId((currentId) => {
          if (filteredSources.some((source) => source.id === currentId)) {
            return currentId;
          }

          const defaultScreen = filteredSources.find((source) =>
            source.name.toLowerCase().includes("entire screen"),
          );

          return defaultScreen?.id ?? filteredSources[0]?.id ?? "";
        });
      } catch (err) {
        if (!isMounted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load available screens and windows",
        );
      } finally {
        if (isMounted) {
          setIsLoadingSources(false);
        }
      }
    };

    void fetchSources();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCapture = async () => {
    if (!selectedSourceId) {
      setError("Please select a screen or window first");
      return;
    }

    setIsCapturing(true);
    setError(null);
    setSaveMessage("");

    try {
      const image = await captureScreen(selectedSourceId);
      setOriginalScreenshot(image);
      setScreenshot(image);
      setIsCropMode(false);
      setSaveMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to capture the screen",
      );
    } finally {
      setIsCapturing(false);
    }
  };

  const handleResetCrop = () => {
    if (!originalScreenshot) return;
    setScreenshot(originalScreenshot);
    setIsCropMode(false);
    setSaveMessage("");
    setError(null);
  };

  const handleSave = async () => {
    if (!screenshot) return;
    setSaveMessage("");

    try {
      const result = await window.electronAPI.saveScreenshot(screenshot);
      if (result.canceled) {
        setSaveMessage("Save cancelled");
        return;
      }
      setSaveMessage(`Screenshot saved to: ${result.filePath}`);
    } catch (err) {
      setSaveMessage(
        err instanceof Error ? err.message : "Failed to save screenshot",
      );
    }
  };

  const handleSaveAnnotated = async (imageDataUrl: string) => {
    setSaveMessage("");
    try {
      const result = await window.electronAPI.saveScreenshot(imageDataUrl);
      if (result.canceled) {
        setSaveMessage("Save cancelled");
        return;
      }

      setSaveMessage(`Annoted screenshot saved to: ${result.filePath}`);
    } catch (err) {
      setSaveMessage(
        err instanceof Error
          ? err.message
          : "Failed to save annoted screenshot",
      );
    }
  };

  const handleApplyCrop = async (region: {
    x: number;
    y: number;
    width: number;
    height: number;
  }) => {
    if (!screenshot) return;
    const image = new Image();

    image.onload = () => {
      const displayWidth = image.naturalWidth;
      const displayHeight = image.naturalHeight;

      const imageElement = document.querySelector(
        '[alt="screenshot to crop"]',
      ) as HTMLImageElement | null;
      if (!imageElement) {
        setError("Screenshot dimensions are invalid");
        return;
      }

      const rect = imageElement.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        setError("Screenshot dimensions are invalid");
        return;
      }

      const scaleX = displayWidth / rect.width;
      const scaleY = displayHeight / rect.height;

      const sourceX = Math.round(region.x * scaleX);
      const sourceY = Math.round(region.y * scaleY);
      const sourceWidth = Math.round(region.width * scaleX);
      const sourceHeight = Math.round(region.height * scaleY);

      const canvas = document.createElement("canvas");
      canvas.width = sourceWidth;
      canvas.height = sourceHeight;

      const context = canvas.getContext("2d");

      if (!context || !sourceWidth || !sourceHeight) {
        setError("Unable to create cropped image");
        return;
      }

      context.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        sourceWidth,
        sourceHeight,
      );

      setScreenshot(canvas.toDataURL("image/png"));
      setIsCropMode(false);
      setSaveMessage("");
      setError(null);
    };

    image.onerror = () => {
      setError("Failed to load the screenshot");
    };

    image.src = screenshot;
  };

  return (
    <main className="p-6">
      <h1 className="text-center text-2xl font-bold">Snapmark</h1>
      <p className="mt-1">Capture entire screen or an individual window</p>
      {/* <section className="mt-5"> */}
      <button
        type="button"
        onClick={() => void loadSources(true)}
        disabled={isLoadingSources || isRefreshingSources || isCapturing}
        className="mb-3 disabled:opacity-50  hover:underline cursor-pointer"
      >
        {isRefreshingSources ? "Refreshing..." : "Refresh sources"}
      </button>
      <label htmlFor="source" className="mb-2 block font-medium">
        Select screen or window
      </label>
      <div className="flex flex-wrap gap-4">
        {isLoadingSources && <p>Loading available sources...</p>}
        {sources.map((source) => {
          const isSelected = selectedSourceId === source.id;

          return (
            <button
              key={source.id}
              type="button"
              onClick={() => {
                if (isCapturing || isRefreshingSources || isLoadingSources)
                  return;

                setSelectedSourceId(source.id);
                setError(null);
              }}
              disabled={isCapturing || isRefreshingSources || isLoadingSources}
              aria-pressed={isSelected}
              className={`mt-3 flex w-56 cursor-pointer flex-col gap-2
        rounded-lg p-2 text-left
        disabled:cursor-not-allowed disabled:opacity-60
        ${
          isSelected
            ? "ring-4 ring-green-500 ring-offset-2"
            : "ring-1 ring-transparent hover:ring-green-500"
        }`}
            >
              <img
                src={source.thumbnail}
                alt=""
                className="h-32 w-full rounded-md border border-gray-300 object-contain"
              />

              <span className="truncate text-sm font-medium">
                {source.name}
              </span>
            </button>
          );
        })}
      </div>
      <button
        onClick={handleCapture}
        disabled={isCapturing || isLoadingSources || !selectedSourceId}
        className="mt-4 rounded-lg p-2 bg-green-500 text-white"
      >
        {isCapturing ? "Capturing" : "Capture screenshot"}
      </button>
      {error && <span className="text-red-500">{error}</span>}

      {screenshot && (
        <section className="mt-4 flex flex-col">
          <h2>Screenshot preview</h2>
          {!isCropMode && (
            <>
              <img
                src={screenshot}
                alt="Captured screenshot"
                className="block h-auto w-full max-w-250 riunded-lg border"
              />
              <div className="mx-auto mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  className="rounded-lg bg-green-500 p-2 text-white"
                  onClick={() => setIsCropMode(true)}
                >
                  Crop screenshot
                </button>
                <button
                  type="button"
                  className="rounded-lg p-2 bg-green-500 text-white disabled:opacity-50"
                  onClick={handleResetCrop}
                  disabled={
                    !originalScreenshot || screenshot === originalScreenshot
                  }
                >
                  Reset Crop
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditMode((current) => !current)}
                  className="rounded-lg p-2 bg-green-500 text-white disabled:opacity-50"
                >
                  {isEditMode ? "Close editor" : "Edit screenshot"}
                </button>
                <button
                  className="rounded-lg p-2 bg-green-500 text-white"
                  onClick={handleSave}
                >
                  Save screenshot
                </button>
              </div>
              {isEditMode && (
                <ScreenshotEditor
                  image={screenshot}
                  onAnnotationsChange={setAnnotations}
                  onExport={handleSaveAnnotated}
                />
              )}
            </>
          )}
          {isCropMode && (
            <RegionSelector
              image={screenshot}
              onCancel={() => setIsCropMode(false)}
              onApply={handleApplyCrop}
            />
          )}

          {saveMessage && <p className="mt-2">{saveMessage}</p>}
        </section>
      )}
    </main>
  );
};

export default App;
