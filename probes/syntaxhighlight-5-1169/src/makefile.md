```makefile
# c \
  more
include x.mk
ifeq ($(OS),Windows_NT)
  A ?= $(shell uname -s)
else
  export B += ${HOME}
endif
define run
	echo "$(1)" 'q $$x'
endef
%.o: %.c | dir
	@$(CC) -c $< -o $(@D)/$*.o && cd "$$PWD" \
	  || exit 1
.PHONY: clean all
a b: X := 1
clean: ; rm -f $(wildcard *.o) $(patsubst %.c,%.o,$(S))
```
