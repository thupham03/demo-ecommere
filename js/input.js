const fileInput = document.getElementById("fileInput");
const dropZone = document.querySelector(".drop-zone");
const imageGrid = document.getElementById("imageGrid");
const imgBoxes = document.querySelectorAll(".img-box");
let uploadedImages = [];

// File input change event
fileInput.addEventListener("change", function (e) {
  handleFiles(e.target.files);
});

// Drag and drop functionality
dropZone.addEventListener("dragover", function (e) {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", function (e) {
  e.preventDefault();
  dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", function (e) {
  e.preventDefault();
  dropZone.classList.remove("dragover");
  handleFiles(e.dataTransfer.files);
});

function handleFiles(files) {
  Array.from(files).forEach((file) => {
    if (file.type.startsWith("image/") && uploadedImages.length < 4) {
      const reader = new FileReader();
      reader.onload = function (e) {
        addImageToSlot(e.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });
}

function addImageToSlot(imageSrc, fileName) {
  const emptySlot = Array.from(imgBoxes).find(
    (slot) => !slot.classList.contains("filled")
  );

  if (emptySlot) {
    const img = document.createElement("img");
    img.src = imageSrc;
    img.alt = fileName;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = '<i class="fas fa-minus"></i>';
    deleteBtn.onclick = function (e) {
      e.stopPropagation();
      removeImage(emptySlot);
    };

    emptySlot.innerHTML = "";
    emptySlot.appendChild(img);
    emptySlot.appendChild(deleteBtn);
    emptySlot.classList.add("filled");

    uploadedImages.push({
      slot: emptySlot,
      src: imageSrc,
      name: fileName,
    });
  }
}

function removeImage(slot) {
  const index = uploadedImages.findIndex((img) => img.slot === slot);
  if (index > -1) {
    uploadedImages.splice(index, 1);
    slot.innerHTML = "";
    slot.classList.remove("filled");
  }
}

// Button events
document.querySelector(".cancel-btn").addEventListener("click", function () {
  // Reset form
  document.querySelector(".text-area").value = "";
  document.querySelector(".qty-input").value = "10";

  // Clear all images
  uploadedImages = [];
  imgBoxes.forEach((slot) => {
    slot.innerHTML = "";
    slot.classList.remove("filled");
  });
});

document.querySelector(".submit-btn").addEventListener("click", function () {
  const requirements = document.querySelector(".text-area").value;
  const quantity = document.querySelector(".qty-input").value;

  if (!requirements.trim()) {
    alert("Vui lòng nhập yêu cầu chi tiết!");
    return;
  }

  alert(
    `Đã gửi yêu cầu:\nSố lượng: ${quantity} pcs\nSố hình ảnh: ${uploadedImages.length}\nYêu cầu: ${requirements}`
  );
});
