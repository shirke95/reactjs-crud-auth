import { useState } from "react";
import { create } from "../services/tutorialService";

function AddTutorial() {
  const [tutorial, setTutorial] = useState({
    id: null,
    title: "",
    description: "",
    published: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const onChangeTitle = (e) => {
    setTutorial({
      ...tutorial,
      title: e.target.value,
    });
  };

  const onChangeDescription = (e) => {
    setTutorial({
      ...tutorial,
      description: e.target.value,
    });
  };

  const saveTutorial = async () => {
    try {
      const data = {
        title: tutorial.title,
        description: tutorial.description,
      };

      const response = await create(data);

      setTutorial({
        id: response.data.id,
        title: response.data.title,
        description: response.data.description,
        published: response.data.published,
      });

      setSubmitted(true);

      // console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const newTutorial = () => {
    setTutorial({
      id: null,
      title: "",
      description: "",
      published: false,
    });

    setSubmitted(false);
  };

  return (
    <div className="submit-form">
      {submitted ? (
        <div>
          <h4>You submitted successfully!</h4>

          <button className="btn btn-success" onClick={newTutorial}>
            Add Another
          </button>
        </div>
      ) : (
        <>
          <div className="mb-3">
            <label className="form-label">Title</label>

            <input
              type="text"
              className="form-control"
              value={tutorial.title}
              onChange={onChangeTitle}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>

            <input
              type="text"
              className="form-control"
              value={tutorial.description}
              onChange={onChangeDescription}
            />
          </div>

          <button className="btn btn-primary" onClick={saveTutorial}>
            Submit
          </button>
        </>
      )}
    </div>
  );
}

export default AddTutorial;
