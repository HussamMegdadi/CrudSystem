var fullNameInput = document.getElementById('fullName');
var phoneNumberInput = document.getElementById('phoneNumber');
var emailAddressInput = document.getElementById('emailAddress');
var addressInput = document.getElementById('address');
var contactGroupInput = document.getElementById('contactGroup');
var contactNotesInput = document.getElementById('contactNotes');
var isFavoriteInput = document.getElementById('isFavorite');
var isEmergencyInput = document.getElementById('isEmergency');
var searchInput = document.getElementById('searchInput');

var key = "data";
var infoList = [];


var content = `
<div id="emptyState" class="empty-state text-center">
    <div class="empty-icon">
        <i class="fs-5 fa-solid fa-address-book fs-3"></i>
    </div>
    <h5 class="mb-0" style="color:#5d6b78;">No contacts found</h5>
    <div class="text-muted small">Click "Add Contact" to get started</div>
</div>
`;


if (localStorage.getItem(key) != null) {
    try {
        infoList = JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
        infoList = [];
    }
    displayCards(infoList);
    document.getElementById('total').innerHTML = `<p class="text-dark-emphasis">TOTAL <br><span class="fw-bolder">${infoList.length}</span></p>`;
}

checkLength(infoList);


function checkLength(list) {
    if (!list || list.length == 0) {
        document.getElementById('showCards').innerHTML = content;
    }
}

function createCard(){
    var Information = {
        fullName: fullNameInput.value,
        phoneNumber: phoneNumberInput.value,
        emailAddress: emailAddressInput.value,
        address: addressInput.value,
        contactGroup: contactGroupInput.value,
        contactNotes: contactNotesInput.value,
    };

    if(!Information.fullName || !Information.phoneNumber){
        alert('Please enter full name and phone number.');
        return;
    }

    infoList.push(Information);
    localStorage.setItem(key, JSON.stringify(infoList));
    displayCards(infoList);
    document.getElementById('total').innerHTML = `<p class="text-dark-emphasis">TOTAL <br><span class="fw-bolder">${infoList.length}</span></p>`;
    clearInputs();

    var modalEl = document.getElementById('addNewContactModal');
    var modalInstance = bootstrap.Modal.getInstance(modalEl);
    if(modalInstance){
        modalInstance.hide();
    }
}

function displayCards(list) {
    var contents = '';

    if (!list || list.length === 0) {
        document.getElementById('showCards').innerHTML = content;
        return;
    }

    for(var i = 0; i < list.length; i++){
        var item = list[i];
        contents += `
            <div class="col-6">
                <div class="card rounded-2 mb-3" style="max-width: 26rem;">
                    <div class="card-header bg-white" style="height:13rem;">
                        <div class="name d-flex align-items-center gap-3">
                            <div class="text">
                                <h2 class="fs-4">${item.fullName || ''}</h2>
                                <p class="text-dark-emphasis"><span class="bg-info-subtle p-1 rounded-3 text-info"><i class="fa-solid fa-phone"></i></span> ${item.phoneNumber || ''}</p>
                            </div>
                        </div>
                        <div class="email ${(item.emailAddress===""||!item.emailAddress) ? "d-none" : ""}">
                            <p><span class="bg-body-secondary rounded-2 p-1"><i style="color: #7F22FE;" class="fa-solid fa-envelope"></i></span> ${item.emailAddress || ''}</p>
                        </div>
                        <div class="address ${(item.address===""||!item.address) ? "d-none" : ""}">
                             <p><span style="background-color: #D0FAE5;" class="rounded-2 p-1"><i style="color: #009966;" class="fa-solid fa-location-dot"></i></span> ${item.address || ''}</p>
                        </div>
                    </div>
                    <div class="card-body bg-light">
                        <div class="d-flex justify-content-between">
                            <div class="d-flex gap-2">
                                <button style="background-color: #D0FAE5;" class="border fa-border-none"><i style="color: #009966;" class="fa-solid fa-phone"></i></button>
                                <button style="background-color: #EDE9FE;" class="border fa-border-none"><i style="color: #7F22FE;" class="fa-solid fa-envelope"></i></button>
                            </div>
                            <div class="d-flex gap-2">
                                <button class="fav border fa-border-none"><i class="fa-solid fa-star"></i></button>
                                <button class="eme border fa-border-none"><i class="fa-regular fa-heart"></i></button>
                                <button onclick="setUpFormToUpdate(${i})" data-bs-toggle="modal" data-bs-target="#addNewContactModal" class="change border fa-border-none"><i class="fa-solid fa-pen"></i></button>
                                <button onclick="deleteCard(${i})" class="del border fa-border-none"><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    document.getElementById('showCards').innerHTML = contents;
}

function clearInputs(){
    fullNameInput.value = "";
    phoneNumberInput.value = "";
    emailAddressInput.value = "";
    addressInput.value = "";
    contactGroupInput.value = "";
    contactNotesInput.value = "";
}


function deleteCard(index){
    infoList.splice(index,1);
    localStorage.setItem(key, JSON.stringify(infoList));
    displayCards(infoList);
    if(infoList.length==0){
        document.getElementById('showCards').innerHTML = content;
    }
    document.getElementById('total').innerHTML = `<p class="text-dark-emphasis">TOTAL <br><span class="fw-bolder">${infoList.length}</span></p>`;
}

var curIndex = 0; 

function setUpFormToUpdate(index) {
    curIndex = index;
    var clickCard = infoList[index];
    fullNameInput.value = clickCard.fullName;
    phoneNumberInput.value = clickCard.phoneNumber;
    emailAddressInput.value = clickCard.emailAddress;
    addressInput.value = clickCard.address;
    contactGroupInput.value = clickCard.contactGroup;
    contactNotesInput.value = clickCard.contactNotes;
    var btn = document.getElementById('addCard');
    if (btn) btn.onclick = Update;
}

function Update(){
    if (!infoList[curIndex]) return;
    infoList[curIndex].fullName = fullNameInput.value;
    infoList[curIndex].phoneNumber = phoneNumberInput.value;
    infoList[curIndex].emailAddress = emailAddressInput.value;
    infoList[curIndex].address = addressInput.value;
    infoList[curIndex].contactGroup = contactGroupInput.value;
    infoList[curIndex].contactNotes = contactNotesInput.value;
    
    localStorage.setItem(key, JSON.stringify(infoList));
    displayCards(infoList);

    
    var btn = document.getElementById('addCard');
    if (btn) btn.onclick = createCard;

    
    document.getElementById('total').innerHTML = `<p class="text-dark-emphasis">TOTAL <br><span class="fw-bolder">${infoList.length}</span></p>`;

    
    var modalEl = document.getElementById('addNewContactModal');
    var modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();
}


searchInput.addEventListener('input',function(){
    var value = (searchInput.value || '').toLowerCase().trim();
    if (value === '') {
        displayCards(infoList);
        return;
    }
    var newList = [];
    for(var i=0;i<infoList.length;i++){
        var name = (infoList[i].fullName || '').toString().toLowerCase().trim();
        var phone = (infoList[i].phoneNumber || '').toString().toLowerCase().trim();
        var mail = (infoList[i].emailAddress || '').toString().toLowerCase().trim();
        if(name.indexOf(value) !== -1 || phone.indexOf(value) !== -1 || mail.indexOf(value) !== -1){
            newList.push(infoList[i]);
        }
    }
    displayCards(newList);
});