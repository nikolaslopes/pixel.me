import { ChangeEvent, RefObject, useState, DragEvent } from 'react';
import { UploadIcon } from '@radix-ui/react-icons';
import { useTranslation } from 'react-i18next';

import { ErrorMessage } from './ErrorMessage';

interface UploadSectionProps {
  fileInputRef: RefObject<HTMLInputElement | null>;
  onUploadClick: () => void;
  onImageUpload: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const UploadSection: React.FC<UploadSectionProps> = ({
  fileInputRef,
  onUploadClick,
  onImageUpload,
}) => {
  const { t: getText } = useTranslation();
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isValidImageFile = (file: File): boolean => {
    const validTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/bmp',
      'image/tiff',
    ];
    return validTypes.includes(file.type);
  };

  const handleFiles = (files: FileList) => {
    const file = files[0];

    if (!file) return;

    setErrorMessage(null);

    if (!isValidImageFile(file)) {
      const errorMsg = getText('upload.invalidFiles', {
        file: file.name,
      });

      setErrorMessage(errorMsg);
      setTimeout(() => setErrorMessage(null), 5000);
      return;
    }

    const mockEvent = {
      target: {
        files: {
          0: file,
          length: 1,
          item: (index: number) => (index === 0 ? file : null),
          [Symbol.iterator]: function* () {
            yield file;
          },
        },
      },
    } as unknown as ChangeEvent<HTMLInputElement>;

    onImageUpload(mockEvent);
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFiles(files);
    }
  };

  return (
    <div className="mb-6">
      {errorMessage && <ErrorMessage message={errorMessage} />}

      <div
        className={`cursor-pointer rounded-2xl border border-dashed px-6 py-10 text-center transition-colors duration-200 ${
          isDragOver
            ? 'border-pink-400 bg-pink-400/10'
            : 'border-white/25 bg-white/5 hover:border-pink-400/70 hover:bg-white/10'
        }`}
        onClick={onUploadClick}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <span
          className={`mx-auto mb-4 flex size-12 items-center justify-center rounded-xl ring-1 ${
            isDragOver
              ? 'bg-pink-400/15 text-pink-300 ring-pink-400/40'
              : 'bg-white/10 text-pink-400 ring-white/15'
          }`}
        >
          <UploadIcon className="size-5" />
        </span>
        <p className="text-base text-white">
          {isDragOver ? getText('upload.drop') : getText('upload.title')}
        </p>
        <p className="mt-1 text-xs text-blue-200/80">
          {isDragOver ? getText('upload.dropDescription') : getText('upload.description')}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp,image/bmp,image/tiff"
          onChange={onImageUpload}
          className="hidden"
          multiple={false}
        />
      </div>
    </div>
  );
};
