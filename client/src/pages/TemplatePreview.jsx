import { useParams } from "react-router-dom";
import { templateMap } from "../config/templateConfig";
import { useEffect, useState, Suspense } from "react";
import { useDispatch } from "react-redux"; // Assuming you're using Redux
import PreviewSection from "../components/PreviewSection";

export default function TemplatePreview() {
  const { templateId } = useParams();
  const [Component, setComponent] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const SelectedTemplate = templateMap[templateId];

    if (SelectedTemplate) {
      SelectedTemplate.import().then((mod) => {
        setComponent(() => mod.default); // set dynamically loaded component
      });
    } else {
      setComponent(null);
    }
  }, [templateId, dispatch]);

  return (<PreviewSection Component={Component}/>);
}
