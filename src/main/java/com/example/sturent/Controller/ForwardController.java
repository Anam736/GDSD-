package com.example.sturent.Controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ForwardController {

    //for e.g. /filter or /landlordProfile
    @GetMapping(value = "/{path:[^\\.]*}")  
    public String forward() {
        return "forward:/index.html";
    }

    // for e.g. /listing/3
    @GetMapping(value = "/{path:[^\\.]*}/{morePaths:[^\\.]*}") 
    public String forwardDeeper() {
        return "forward:/index.html";
    }
}

