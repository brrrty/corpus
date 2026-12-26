```zig
//! doc
/// d
const std = @import("std");
pub fn add(comptime T: type, a: ?*const T, b: [*:0]u8) error{Oops}!T {
    const s =
        \\multi "x"
        \\line
    ;
    defer std.debug.print("{s}\n", .{s});
    errdefer |e| { _ = e; }
    return switch (a) { 'a'...'z' => 1, '\n' => 0b10, else => |v| v +% 1.5e3 };
}
test "x" { var arr = [_]u8{1, 2}; try expect(arr[0] == 1); const P = packed struct { a: u3, @"while": i32 = undefined }; }
```
