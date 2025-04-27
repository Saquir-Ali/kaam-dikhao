// components/withFreeTemplatesOnly.jsx

import React from "react";

const withFreeTemplatesOnly = (WrappedComponent) => {
  return function FilteredComponent({ templates, ...rest }) {
    const freeTemplates = templates.filter((template) => template.price === 0);
    return <WrappedComponent templates={freeTemplates} {...rest} />;
  };
};

export default withFreeTemplatesOnly;
