cmake_minimum_required(VERSION 3.14)
project(GUTstarReference LANGUAGES CXX)

add_library(gutstar_reference STATIC GUTstar.cpp GUTstar.h)
target_compile_features(gutstar_reference PUBLIC cxx_std_17)
target_include_directories(gutstar_reference PUBLIC "${CMAKE_CURRENT_SOURCE_DIR}")

add_executable(gutstar_example examples/ted.cpp)
target_link_libraries(gutstar_example PRIVATE gutstar_reference)

include(CTest)
if(BUILD_TESTING)
    add_executable(gutstar_tests tests/ted.cpp)
    target_link_libraries(gutstar_tests PRIVATE gutstar_reference)
    add_test(NAME gutstar_equations COMMAND gutstar_tests)
endif()
