import { submitForm } from "../features/form/formsActions";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export const useFormSubmission = () => {
  const dispatch = useDispatch();
  const handleSubmit = async (templateId, formData) => {
    const result = await dispatch(submitForm({ templateId, formData }));
    if (submitForm.rejected.match(result)) {
      toast.error(result.payload?.message);
      return null;
    } else {
      toast.success(result.payload?.message);
      return result.payload?.data?.customURI; 
    }
  };

  return { handleSubmit };
};
