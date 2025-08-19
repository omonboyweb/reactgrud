import { Button, Dialog, Stack, Typography } from "@mui/material";
import { request } from "./request/request";
import React from "react";
import { Form } from "./form";

export const Card = ({ title, description, id, refetch }) => {
  const [open, setOpen] = React.useState(false);
  const delateUser = () => {
    request.delete(`/todo/${id}`).then((res) => {
      refetch();
    });
  };
  return (
    <>
      <Stack>
        <Typography>{title}</Typography>
        <Typography>{description}</Typography>
        <Button onClick={delateUser} color="error" variant="contained">
          Delate
        </Button>
        <Button
          onClick={() => setOpen(true)}
          variant="contained"
          color="primary"
        >
          Edit
        </Button>
      </Stack>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <Stack p={"40px"}>
          <Form
            setOpen={setOpen}
            refetch={refetch}
            defaultvalue={{ title, description, id }}
          />
        </Stack>
      </Dialog>
    </>
  );
};
