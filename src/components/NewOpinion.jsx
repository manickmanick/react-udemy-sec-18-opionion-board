import { useActionState, use } from "react";
import { OpinionsContext } from "../store/opinions-context";
import { useFormStatus } from "react-dom";
import Submit from "./Submit.jsx";

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);

  async function submitAction(prevState, formData) {
    const enteredValues = Object.fromEntries(formData.entries());
    const errors = [];
    if (!formData.get("userName")) {
      errors.push("userName is required");
    }

    if (!formData.get("title")) {
      errors.push("title is required");
    }

    if (!formData.get("body")) {
      errors.push("body is required");
    }

    if (errors.length) {
      return {
        errors,
        enteredValues,
      };
    }

    await addOpinion({ ...enteredValues });

    return { errors: null };
  }

  const [formState, formAction, pending] = useActionState(submitAction, {
    errors: null,
  });
  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input
              type="text"
              id="userName"
              name="userName"
              defaultValue={formState.enteredValues?.userName}
            />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={formState.enteredValues?.title}
            />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea
            id="body"
            name="body"
            rows={5}
            defaultValue={formState.enteredValues?.body}
          ></textarea>
        </p>

        {formState.errors && (
          <ul className="error">
            {formState.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        )}

        <Submit />
      </form>
    </div>
  );
}
