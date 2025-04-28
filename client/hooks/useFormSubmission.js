import { submitForm } from "../src/Actions/formsActions";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export const useFormSubmission = () => {
  const dispatch = useDispatch();
console.log("called")
  const handleSubmit = async (templateId, formData) => {
    const result = await dispatch(submitForm({ templateId, formData }));
    if (submitForm.rejected.match(result)) {
      toast.error(result.payload?.message);
    } else {
      toast.success(result.payload?.message);
    }
  };

  return { handleSubmit };
};
