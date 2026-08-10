
# useCallback()

--> lifecycle, react memo, useMemo

-- Every re-render = functions are re-created so its reference/memory-address changes
-- memorizes functions

# useCallback is a React Hook that memorizes a function, so the same function reference reused between renders unless dependencies changes. 

# useCallback returns a function

***Not Use useCallback***
  -- when function is not passed as props
  -- small application
  -- light weight component




# useMemo vs useCallback
-- memorize value  --vs--  memorize function