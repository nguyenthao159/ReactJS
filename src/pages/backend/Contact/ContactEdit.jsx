import React, { useEffect, useState } from 'react'
import { Link,redirect, useNavigate, useParams } from 'react-router-dom';
import ContactServices from '../../../services/ContactServices';

const ContactEdit = () => {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState(2);
  const { id } = useParams();
  const navigitor = useNavigate();
  useEffect(() => {
    (async () => {
      const data = await ContactServices.update(id);
      console.log(data);
      const cate = data.contact;
      console.log(cate);
      setName(cate.name);
      setEmail(cate.email);
      setPhone(cate.phone);
      setTitle(cate.title);
      setStatus(cate.status);
    })();
  }, [id]);
  useEffect(() => {
    (async()=>{
      const data = await ContactServices.index();
      setContacts(data.contacts);
    })();
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    //hinh
    var contact = new FormData();
    contact.append("name", name);
    contact.append("email", email);
    contact.append("phone", phone);
    contact.append("title", title);
    contact.append("status", status);
    ContactServices.update(id,contact).then(function (result) {
      navigitor("/admin/contact", { replace: true });
    });
    return redirect("/contact");
  }
  return (
    <>
      <main>
        <div className="card">
          <div className="card-header">
            <div className="row">
              <div className="col-md-6">
                <strong>Quản Lí Liên Hệ</strong>
              </div>
              <div className="col-md-6 text-end">
              <Link
                className="btn btn-sm btn-danger me-1"
                to={"/admin/contact"}
              >
                Quay ve trang chu

                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <form>
              <div className="mb-3">
                <label htmlFor="name">Tên Contact</label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="phone">Số điện thoại</label>
                <input
                  type="text"
                  id="phone"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  id="title"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="status">Trạng thái</label>
                <select
                  className="form-select"
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="1">Hoạt động</option>
                  <option value="2">Không hoạt động</option>
                </select>
              </div>
              <div className="mb-3">
                <button
                  type="button"
                  className="btn btn-success px-5"
                  onClick={handleSubmit}
                >
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  )
}

export default ContactEdit;
