import { Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { request } from "./request/request";

export const Form = ({ setOpen, refetch, defaultvalue }) => {
  const { handleSubmit, register, reset } = useForm({
    defaultValues: {
      title: defaultvalue?.title,
      description: defaultvalue?.description,
    },
  });
  const submit = (data) => {
    if (!defaultvalue) {
      request.post("/todo", data).then((res) => {
        refetch();
      });
    } else {
      request.put(`/todo/${defaultvalue.id}`, data).then((res) => {
        refetch();
        setOpen();
      });
    }
    console.log(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)}>
      <TextField
        {...register("title")}
        placeholder="title"
        variant="outlined"
      />
      <TextField
        {...register("description")}
        placeholder="description "
        variant="outlined"
      />
      <Button type="submit" variant="contained">
        {defaultvalue ? "Edit" : "Send"}
      </Button>
    </form>
  );
};
