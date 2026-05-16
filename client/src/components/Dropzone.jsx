import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

function myDropzone() {
  const onDrop = useCallback((acceptedFiles) => {
    //do something with files
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div {...getRootProps()}>
      <input {...getRootInputProps()} />
      {isDragActive ? (
        <p>Drop your files here...</p>
      ) : (
        <p>Drag and drop some files here, or click to select files</p>
      )}
    </div>
  );
}

export default myDropzone;
