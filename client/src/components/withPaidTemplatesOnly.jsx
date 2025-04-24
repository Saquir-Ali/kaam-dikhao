// components/withPaidTemplatesOnly.jsx

const withPaidTemplatesOnly = (WrappedComponent) => {
    return function FilteredComponent({ templates, ...rest }) {
      const paidTemplates = templates.filter((template) => template.price > 0);
      return <WrappedComponent templates={paidTemplates} {...rest} />;
    };
  };
  
  export default withPaidTemplatesOnly;
  