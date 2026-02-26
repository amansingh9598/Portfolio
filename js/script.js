let isEdit;
let editId = null;

function save() {
  if (isEdit) {
    let title = document.getElementById("title");
    let blog = document.getElementById("blog");
    let tag = document.getElementById("tag");
    let ar = JSON.parse(localStorage.getItem("blog"));
    ar[editId].title = title.value;
    ar[editId].blog = blog.value;
    ar[editId].tag = tag.value;
    ar[editId].date = Date.now();
    localStorage.setItem("blog", JSON.stringify(ar));
    let al = `<div class="alert alert-success alert-dismissible fade show" role="alert">
    Post Updated Successfully.
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;
    document.getElementById("al").innerHTML = al;
    title.value = "";
    blog.value = "";
    tag.value = "";
    isEdit = false;
    editId = null;
    setTimeout(() => {
      window.location.reload(true);
    }, 2000);
  } else {
    let title = document.getElementById("title");
    let blog = document.getElementById("blog");
    let tag = document.getElementById("tag");

    if ((title.value && blog.value && tag.value) == "") {
      alert("Please fill the all field of form");
      return;
    }

    const ar = JSON.parse(localStorage.getItem("blog")) || [];
    const obj = {
      title: title.value.trim(),
      blog: blog.value.trim(),
      tag: tag.value.trim(),
      date: Date.now(),
    };
    ar.push(obj);
    localStorage.setItem("blog", JSON.stringify(ar));
    title.value = "";
    blog.value = "";
    tag.value = "";

    let al = `<div class="alert alert-success alert-dismissible fade show" role="alert">
    Post Created Successfully.
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;
    document.getElementById("al").innerHTML = al;
    setTimeout(() => {
      window.location.reload(true);
    }, 2000);
  }
}

function show() {
  let ar = JSON.parse(localStorage.getItem("blog"));
  ar.forEach((p, i) => {
    let a = `<swiper-slide>
    <div class="col-sm-5 mt-4">
                    <div class="card h-100">
                        <div class="card-body">
                            <h1>${p.title}</h1>
                            <p>${p.blog}</p>
                            <span class="badge text-bg-primary">${p.tag}</span>
                            <br/>
                            <button class="btn btn-success btn-sm mt-5" onclick="edit(${i})" data-bs-toggle="offcanvas" href="#offcanvasExample" role="button"
                        aria-controls="offcanvasExample">Edit</button>
                            <button class="btn btn-danger btn-sm mt-5" onclick="del(${i})">Delete</button>
                        </div>
                        
                    </div>
                </div>
                </swiper-slide>`;
    document.getElementById("post").innerHTML += a;
  });
}

show();

function del(a) {
  if (!confirm("Are you sure to delete this post")) {
    return;
  }
  let ar = JSON.parse(localStorage.getItem("blog"));
  ar.splice(a, 1);
  localStorage.setItem("blog", JSON.stringify(ar));
  window.location.reload(true);
}

function edit(a) {
  isEdit = true;
  let ar = JSON.parse(localStorage.getItem("blog"));
  let title = document.getElementById("title");
  let blog = document.getElementById("blog");
  let tag = document.getElementById("tag");
  title.value = ar[a].title;
  blog.value = ar[a].blog;
  tag.value = ar[a].tag;
  editId = a;
}
