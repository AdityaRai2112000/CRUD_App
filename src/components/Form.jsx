/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import { postData, updatePost } from "../apis/PostApis";

export const Form = ({ data, setData, updateDataApi, setUpdateDataApi }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  // update the button state to EDIT / ADD
  const isEmpty = Object.keys(updateDataApi).length === 0;

  // get the updated data and add to input field
  useEffect(() => {
    updateDataApi &&
      setAddData({
        title: updateDataApi.title || "",
        body: updateDataApi.body || "",
      });
  }, [updateDataApi]);

  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setAddData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // add new post data from user input
  const addPostData = async () => {
    const res = await postData(addData);
    console.log("res", res);
    if (res.status === 201) {
      setData([...data, res.data]);
      setAddData({ title: "", body: "" });
    }
  };

  // updatePostData

  const updatePostData = async () => {
    try {
      const res = await updatePost(updateDataApi.id, addData);
      console.log(res);
      if (res.status === 200) {
        setData((prev) => {
          return prev.map((curElem) => {
            return curElem.id === res.data.id ? res.data : curElem;
          });
        });
        setAddData({ title: "", body: "" });
        setUpdateDataApi({});
      }
    } catch (error) {
      console.log(error);
    }
  };

  // form submission
  const handleFormSubmit = (e) => {
    // console.log(e);
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if (action === "Add") {
      addPostData();
    } else if (action === "Edit") {
      updatePostData();
    }
  };

  // validate form to prevent submitting empty posts
  const isValidForm = !addData.title.trim() || !addData.body.trim();
  return (
    <>
      <form action="" onSubmit={handleFormSubmit}>
        <div>
          <label htmlFor="title"></label>
          <input
            type="text"
            autoComplete="off"
            id="title"
            name="title"
            placeholder="Add Title"
            value={addData.title}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="body"></label>
          <input
            type="text"
            autoComplete="off"
            id="body"
            name="body"
            placeholder="Add Post"
            value={addData.body}
            onChange={handleInputChange}
          />
        </div>
        <button
          type="submit"
          value={isEmpty ? "Add" : "Edit"}
          disabled={isValidForm}
        >
          {isEmpty ? "Add" : "Edit"}
        </button>
      </form>
    </>
  );
};
