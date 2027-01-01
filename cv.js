
const form = document.getElementById("cvForm");
const fileInput = document.getElementById("cvFile");
const uploadArea = document.getElementById("uploadArea");
const filePreview = document.getElementById("filePreview");
const fileName = document.getElementById("fileName");
const fileSize = document.getElementById("fileSize");
const removeFile = document.getElementById("removeFile");
const formMessage = document.getElementById("formMessage");

const MAX_SIZE = 5 * 1024 * 1024;


// FILE SIZE FORMAT

function formatSize(bytes) {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}


// FILE VALIDATION

function validateFile(file) {

    if (!file) return false;

    const validPDF =
        file.type === "application/pdf" &&
        file.name.toLowerCase().endsWith(".pdf");

    if (!validPDF) {
        showMessage("Please upload a PDF file only.", "error");
        return false;
    }

    if (file.size === 0 || file.size > MAX_SIZE) {
        showMessage("File size must be between 1 byte and 5 MB.", "error");
        return false;
    }

    return true;
}


// SHOW FILE PREVIEW

function displayFile(file) {

    if (!validateFile(file)) {
        fileInput.value = "";
        filePreview.hidden = true;
        return;
    }

    fileName.textContent = file.name;
    fileSize.textContent = formatSize(file.size);

    filePreview.hidden = false;

    showMessage("", "");
}


// FILE INPUT

fileInput.addEventListener("change", () => {

    const file = fileInput.files[0];

    if (file) displayFile(file);

});


// REMOVE FILE

removeFile.addEventListener("click", () => {

    fileInput.value = "";
    filePreview.hidden = true;

    showMessage("", "");

});


// DRAG AND DROP

uploadArea.addEventListener("dragover", (event) => {

    event.preventDefault();
    uploadArea.classList.add("dragging");

});

uploadArea.addEventListener("dragleave", () => {

    uploadArea.classList.remove("dragging");

});

uploadArea.addEventListener("drop", (event) => {

    event.preventDefault();

    uploadArea.classList.remove("dragging");

    const file = event.dataTransfer.files[0];

    if (!file) return;

    const transfer = new DataTransfer();
    transfer.items.add(file);

    fileInput.files = transfer.files;

    displayFile(file);

});


// MESSAGE

function showMessage(message, type) {

    formMessage.textContent = message;
    formMessage.className = type;

}


// FORM SUBMISSION - UI DEMO ONLY

form.addEventListener("submit", (event) => {

    event.preventDefault();

    showMessage("", "");

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const file = fileInput.files[0];

    if (!validateFile(file)) return;

    const submitButton = document.getElementById("submitBtn");

    submitButton.disabled = true;

    submitButton.innerHTML = "Processing...";

    setTimeout(() => {

        showMessage(
            "Demo only: Your form is valid! Database connection is not enabled yet.",
            "success"
        );

        submitButton.disabled = false;

        submitButton.innerHTML = 'Share My CV <span>→</span>';

    }, 500);

});
