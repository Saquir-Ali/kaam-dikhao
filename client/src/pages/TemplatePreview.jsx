import { useParams } from "react-router-dom";
import Template1 from "../data/templates/template1/src/template1";

const templatesMap = {
  template1: Template1,
  template2: Template1, // map to Template1 for now
  template3: Template1,
};

export default function TemplatePreview() {
  const { templateId } = useParams();
  const SelectedTemplate = templatesMap[templateId] || Template1;

  return <SelectedTemplate />;
}
