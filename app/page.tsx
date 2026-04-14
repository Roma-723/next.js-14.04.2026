"use client"
import { IData, IImages } from "./types/type";
import { Switch } from "@mui/material";
import { UseTodo } from "./todo/todo";
import { Button, Modal } from "antd";
import { useState } from "react";
import TextField from "@mui/material/TextField";
import { useForm } from "react-hook-form";

export default function Home() {
  const { data, deleteUser, checkUser, AddUser, editUser } = UseTodo();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [idx, setIdx] = useState(null)
  const showModal = () => {
    setIsModalOpen(true);
  };
  const showLoading = () => {
    setOpen(true);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };


  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const { register, handleSubmit, setValue } = useForm();

  const addUsers = (e: any) => {
    const formData = new FormData();
    formData.append("name", e.name);
    formData.append("description", e.description);

    for (let i = 0; i < e.images.length; i++) {
      formData.append("Images", e.images[i]);
    }

    AddUser(formData);
    setIsModalOpen(false);
  };

  function editUsers(e:any){
    editUser({
      id: idx,
      name: e.nameEdit,
      description: e.descEdit
    })
  }
  function openModalEdit(e: any) {
    setIdx(e.id)
    setValue("nameEdit",e.name)
    setValue("descEdit",e.description)
    showLoading()
  }



  return (
    <div>
      <Button className="mt-10 ml-40 mb-10" type="primary" onClick={showModal}>
        Add User
      </Button>
      <Modal
        title="Basic Modal"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
      >
        <form onSubmit={handleSubmit(addUsers)} className="flex flex-col gap-4">
          <TextField {...register("name")} label="Name" variant="outlined" />
          <TextField {...register("description")} label="Description" variant="outlined" />
          <input {...register("images")} multiple type="file" />
          <button type="submit" className="bg-blue-600 text-white py-2 rounded">
            save
          </button>
        </form>
      </Modal>

      <Modal
        title={<p>Loading Modal</p>}
        footer={
          <Button type="primary" onClick={showLoading}>
            Reload
          </Button>
        }
        loading={loading}
        open={open}
        onCancel={() => setOpen(false)}
      >
        <form onSubmit={handleSubmit(editUsers)}>
          <TextField {...register("nameEdit")} label="Name" variant="outlined" />
          <TextField {...register("descEdit")} label="Description" variant="outlined" />
          <button>sav</button>

        </form>
      </Modal>

      <div className="flex gap-5 flex-wrap m-auto">
        {data?.data?.map((e: IData) => {
          return (
            <div key={e.id} className="shadow w-60 h-80 m-auto">
              {e.images?.map((img: IImages) => {
                return (
                  <div key={img.id}>
                    <img
                      className="w-full h-50"
                      src={`http://37.27.29.18:8001/images/${img.imageName}`}
                      alt=""
                    />
                  </div>
                );
              })}
              <p className="text-center text-xl font-bold">{e.name}</p>
              <p className="text-center font-medium">{e.description}</p>
              <div className="flex justify-around mt-5">
                <button
                  onClick={() => deleteUser(e.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded-[5px]"
                >
                  Delete
                </button>
                <button onClick={() => openModalEdit(e)} className="bg-green-600 text-white px-2 py-1 rounded-[5px]">
                  Edit
                </button>
                <button className="bg-gray-600 text-white px-2 py-1 rounded-[5px]">
                  Info
                </button>
                <Switch checked={e.isCompleted} onChange={() => checkUser(e.id)} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}