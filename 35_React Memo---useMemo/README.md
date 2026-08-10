# React Memo-

- HOC
- React.memo shallow comparison kore, ai jonno stability onek important, (useState, useMemo, useCallback) 
    *** if you save reference types into useState(...) then the memory-location/reference will remain the same, as a result child component won't be re-rendered if prop not get changes. if you change the data using setData(...) then reference will be changed.
- By default it works fine with primitive values


# Primitive data types

    number
    string
    boolean
    null
    undefined

# reference type (address)

    object
    array 
    function




# useMemo()

    -- Hook
    -- memorizes only previous value (save, cache)
    **-- useMemo() is a react hook that performs expensive calculation and then save/cache the result so that unnecessary re-computation not happen

****Like****
    cart page - too many products - total price (expensive calculation)

    expensive calculation - time^^

    state changes --> re-render --> expensive calculation -- time^^



