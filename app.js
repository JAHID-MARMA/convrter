async function convertFiles() {
  const files = document.getElementById('fileInput').files;
  const conversionType = document.getElementById('conversionType').value;
  if (!files.length) {
    alert("Please select file(s).");
    return;
  }

  const formData = new FormData();
  for (const file of files) {
    formData.append("files", file);
  }
  formData.append("type", conversionType);

  try {
    const res = await fetch(`https://example.com/api/convert`, {
      method: 'POST',
      body: formData
    });
    if (!res.ok) throw new Error("Conversion failed");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "converted_file.zip";
    a.click();
  } catch (e) {
    alert(e.message);
  }
}