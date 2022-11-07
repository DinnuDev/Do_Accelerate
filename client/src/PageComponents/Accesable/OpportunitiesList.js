import React from "react";

import Opportunity from "./Opportunity";

const OpportunitiesList = React.memo(({ opportunities,category,handleDelete,handleEdit,handleAdd,toggleSideBar }) => {
  return opportunities.map((opportunity, index) => (
    <Opportunity key={opportunity.id}  index={index} category={category} handleDelete={handleDelete} toggleSideBar={toggleSideBar}
    handleEdit={handleEdit} handleAdd={handleAdd} 
    {...opportunity}>
    </Opportunity>
    
  ));
});

export default OpportunitiesList;
