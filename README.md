# ICS313-HW1
Documentation
Start by building the SELF object, it requres 5 components in its archetecture, the slots, parent's slot name,
value, messages, and primitivefunction. 

-initialize 
constructor
    - creates the empty structure 
    - primitive is false as a default because most objects are not functions
    - value is null so objects starts as plain objects, but it can be overridden when a value is assigned
copy
    - copies the structure from constructor and then copies the data from input, in this case 3 and 7
    - .slice copy of an arrays

sendmessage
    -invocation to make a copy without having to modifying where it came from

